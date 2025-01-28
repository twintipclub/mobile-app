import { useCallback, useMemo, useRef } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useFormikContext } from "formik";
import ArrowPressable from "@/components/common/ArrowPressable";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import Divider from "@/components/common/Divider";
import { Day } from "../../days";
import { Timing } from "../../timing";
import { TIMINGS_ITEMS } from "../../timingsItems";
import { FormValues } from "./FormTypes";
import { ArrowRightBlackIcon, CorrectIcon } from "@/constants/icons";

interface Props {
  day: Day;
}

export default function CustomTimingDayItem({ day }: Props) {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const changeTimingRef = useRef<BottomSheetModalMethods>(null);

  const timing = useMemo(() => {
    return (values.timings as Record<Day, Timing>)[day];
  }, [values.timings, day]);

  const handleOpenChangeTimingSheet = useCallback(() => {
    changeTimingRef.current?.present();
  }, []);

  const handleCloseChangeTimingSheet = useCallback(() => {
    changeTimingRef.current?.dismiss();
  }, []);

  const handleTimingChange = useCallback(
    (newTiming: string) => {
      if (newTiming !== timing)
        setFieldValue("timings", {
          ...(typeof values.timings === "object" ? values.timings : {}),
          [day]: newTiming,
        });
    },
    [timing, setFieldValue, values.timings, day],
  );

  const handleSheetChanges = useCallback(() => {}, []);

  return (
    <View>
      <ArrowPressable
        text={day}
        RightComponent={
          <View className="flex-row items-center gap-2 pr-2">
            <Text className="text-sm font-medium font-roboto-500 tracking-wide">
              {timing}
            </Text>
            <ArrowRightBlackIcon />
          </View>
        }
        onPress={handleOpenChangeTimingSheet}
        className="bg-transparent"
      />

      <ActionSheet
        BottomSheetModalRef={changeTimingRef}
        handleSheetChanges={handleSheetChanges}
        snapPoints={["40%"]}
      >
        <ActionSheetTitle
          title="Select Timing"
          handleSheetClose={handleCloseChangeTimingSheet}
        />
        <View className="grow justify-center">
          {TIMINGS_ITEMS.map((item, index) => (
            <View key={`${index}-${item.timeRange}`}>
              <ArrowPressable
                title={item.label}
                text={item.timeRange}
                RightComponent={
                  <View
                    className={`${item.value === timing ? "opacity-100" : "opacity-0"} transition-opacity`}
                  >
                    <CorrectIcon />
                  </View>
                }
                onPress={() => handleTimingChange(item.value)}
              />
              {index !== TIMINGS_ITEMS.length - 1 && (
                <Divider className="mx-4" />
              )}
            </View>
          ))}
        </View>
      </ActionSheet>
    </View>
  );
}
