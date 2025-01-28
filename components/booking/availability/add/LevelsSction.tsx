import { View } from "react-native";
import SectionTitle from "@/components/common/SectionTitle";
import SelectionButtonGroup from "@/components/common/SelectionButtonGroup";
import { FormValues } from "./FormTypes";

export default function LevelsSection() {
  return (
    <View className="gap-4">
      <SectionTitle
        title="Levels"
        description="These are the levels you can teach"
      />

      <SelectionButtonGroup<FormValues> name="level" items={LEVELS_ITEMS} />
    </View>
  );
}

const LEVELS_ITEMS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Level 5",
    value: "5",
  },
  {
    label: "Level 6",
    value: "6",
  },
  {
    label: "Level 7",
    value: "7",
  },
  {
    label: "Level 8",
    value: "8",
  },
  {
    label: "Level 9",
    value: "9",
  },
];
