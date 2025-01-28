import { View } from "react-native";
import SectionTitle from "@/components/common/SectionTitle";
import SelectionButtonGroup from "@/components/common/SelectionButtonGroup";
import { FormValues } from "./FormTypes";

export default function StudentsNumberSection() {
  return (
    <View className="gap-4">
      <SectionTitle
        title="Number of students"
        description="Select the number of students you would like to handle at a time"
      />

      <SelectionButtonGroup<FormValues>
        name="studentsNum"
        items={STUDENTS_NUMBER_ITEMS}
      />
    </View>
  );
}

const STUDENTS_NUMBER_ITEMS = [
  {
    label: "One only",
    value: "1",
  },
  {
    label: "Up to 2",
    value: "2",
  },
  {
    label: "Up to 3",
    value: "3",
  },
  {
    label: "Up to 4",
    value: "4",
  },
  {
    label: "Up to 5",
    value: "5",
  },
  {
    label: "Up to 6",
    value: "6",
  },
];
