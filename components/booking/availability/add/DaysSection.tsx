import { useCallback } from "react";
import { View } from "react-native";
import { useFormikContext } from "formik";
import SectionTitle from "@/components/common/SectionTitle";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import { DAYS_ITEMS, Day, daysOrder } from "../../days";
import { FormValues } from "./FormTypes";

export default function DaysSection() {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  const toggleDay = useCallback(
    (day: string) => {
      let updatedDays;

      // Check if the day already exists, then remove or add it accordingly
      if (values.days.includes(day as Day)) {
        updatedDays = values.days.filter((d) => d !== day);
      } else {
        updatedDays = [...values.days, day];
        // Only sort after adding, because removing does not affect order
        updatedDays.sort((a, b) => daysOrder.indexOf(a) - daysOrder.indexOf(b));
      }

      // Update the field value with the updated days
      setFieldValue("days", updatedDays);
    },
    [values.days, setFieldValue],
  );

  return (
    <View className="gap-4">
      <SectionTitle
        title="Days"
        description="Select the days of the week you will be teaching the sessions"
        className={`${values.isRange ? "" : "opacity-40"}`}
      />
      <ToggleButtonsGroup
        items={DAYS_ITEMS}
        value={values.days}
        onValueChange={toggleDay}
        disabled={!values.isRange}
        containerClassName="justify-between bg-[#f5f5f5] p-4 rounded-xl"
        className="p-0 w-8 h-8"
        textClassName="text-base font-roboto-700 text-center font-bold"
      />
    </View>
  );
}
