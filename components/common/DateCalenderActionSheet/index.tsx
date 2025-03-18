import { ForwardedRef, forwardRef } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import dayjs, { Dayjs } from "dayjs";
import DateTimePicker from "react-native-ui-datepicker";
import {
  DatePickeMultipleProps,
  DatePickerRangeProps,
  DatePickerSingleProps,
} from "react-native-ui-datepicker/lib/typescript/src/DateTimePicker";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import Divider from "@/components/common/Divider";
import Button from "@/components/ui/Button";

interface Props {
  title: string;
  pickerProps:
    | DatePickerSingleProps
    | DatePickerRangeProps
    | DatePickeMultipleProps;
}

export default forwardRef(function DateCalenderActionSheet(
  { title, pickerProps }: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const handleClose = () => {
    ref?.current?.dismiss();
  };

  return (
    <ActionSheet
      BottomSheetModalRef={ref}
      handleSheetChanges={() => {}}
      snapPoints={[pickerProps.mode === "range" ? "72%" : "65%", "100%"]}
      contentClassName="pt-1"
      handleIndicatorStyle={{ display: "none" }}
    >
      <ActionSheetTitle
        title={title}
        handleSheetClose={handleClose}
        className="border-transparent -mt-5"
      />

      {pickerProps.mode === "range" && (
        <View className="flex-row border border-[#34303D] rounded-full overflow-hidden mb-2">
          <View className="justify-center items-center flex-1 py-2 px-4">
            <Text className="text-xs font-roboto-400 tracking-wide">From</Text>
            <Text className="text-sm font-medium font-roboto-500 tracking-wide">
              {dayjs(pickerProps.startDate).format("D MMM, YYYY")}
            </Text>
          </View>
          <View className="bg-[#34303D] w-0.5 h-full" />
          <View className="justify-center items-center flex-1 bg-primary-300 py-2 px-4">
            <Text className="text-xs font-roboto-400 tracking-wide">To</Text>
            <Text className="text-sm font-medium font-roboto-500 tracking-wide">
              {dayjs(pickerProps.endDate).format("D MMM, YYYY")}
            </Text>
          </View>
        </View>
      )}

      <DateTimePicker
        selectedItemColor="#000"
        selectedRangeBackgroundColor="#A5D4EF"
        {...pickerProps}
        onChange={
          pickerProps.mode === "range"
            ? ({ startDate }: { startDate: Dayjs; endDate: Dayjs }) =>
                pickerProps.onChange?.(
                  Math.abs(startDate.diff(pickerProps.startDate)) <
                    Math.abs(startDate.diff(pickerProps.endDate))
                    ? { startDate, endDate: pickerProps.endDate }
                    : { startDate: pickerProps.startDate, endDate: startDate },
                )
            : pickerProps.onChange
        }
      />

      <View className="gap-4">
        <Divider />
        <Button
          containerClassName="bg-primary-500"
          textColor="#fff"
          onPress={handleClose}
        >
          Confirm
        </Button>
      </View>
    </ActionSheet>
  );
});
