import { View } from "react-native";
import SectionTitle from "@/components/common/SectionTitle";
import SelectionButtonGroup from "@/components/common/SelectionButtonGroup";
import { ClassType, FormValues } from "./FormTypes";

export default function ClassTypeSection() {
  return (
    <View className="gap-4">
      <SectionTitle
        title="Class Type"
        description="Based on your profile these are the types of classed you can teach"
      />

      <SelectionButtonGroup<FormValues>
        name="classType"
        items={CLASS_TYPES_ITEMS}
      />
    </View>
  );
}

interface ClassTypeItem {
  label: string;
  value: ClassType;
}

const CLASS_TYPES_ITEMS: ClassTypeItem[] = [
  {
    label: "Any",
    value: "any",
  },
  {
    label: "Alpine",
    value: "alpine",
  },
  {
    label: "Freestyle",
    value: "freestyle",
  },
];
