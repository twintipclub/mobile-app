import { useEffect, useState } from "react";
import { View } from "react-native";
import { useFormikContext } from "formik";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import Switch from "@/components/common/Switch";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import { Day } from "../../days";
import { Timing } from "../../timing";
import { TIMINGS_ITEMS } from "../../timingsItems";
import CustomTimingDayItem from "./CustomTimingDayItem";
import { FormValues } from "./FormTypes";

export default function TimingsSection() {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const [isCustomTiming, setIsCustomTiming] = useState(false);

  useEffect(() => {
    if (values.days.length === 0) {
      setIsCustomTiming(false);
    }
  }, [values.days]);

  useEffect(() => {
    setFieldValue(
      "timings",
      isCustomTiming
        ? values.days.reduce(
            (acc, day) => {
              acc[day] =
                (values.timings as Record<Day, Timing>)[day] || "full-day";
              return acc;
            },
            {} as Record<string, string>,
          )
        : "full-day",
    );
  }, [isCustomTiming, setFieldValue, values.days]);

  const handleIsCustomTimingChange = () => setIsCustomTiming((prev) => !prev);

  const handleTimingChange = (timing: string) => {
    setFieldValue("timings", timing);
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Timings"
        description="What is your preferred session times"
        TitleRightComponent={
          <Switch
            value={isCustomTiming}
            onValueChange={
              values.repeatable ? handleIsCustomTimingChange : () => {}
            }
            label="Custom timings"
            className={`${values.repeatable ? "opacity-100" : "opacity-0"} transition-opacity`}
          />
        }
      />

      {!isCustomTiming ? (
        <ToggleButtonsGroup
          items={TIMINGS_ITEMS}
          value={values.timings as Timing}
          onValueChange={handleTimingChange}
          className="flex-1 px-6 py-3"
        />
      ) : (
        <View className="bg-[#f5f5f5] rounded-xl">
          {values.days.map(
            (day, index) =>
              !!(values.timings as Record<Day, Timing>)[day] && (
                <View key={`day-timing-${index}-${day}`}>
                  <CustomTimingDayItem day={day} />
                  {index !== values.days.length - 1 && (
                    <Divider className="mx-4" />
                  )}
                </View>
              ),
          )}
        </View>
      )}
    </View>
  );
}
