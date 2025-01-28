import { View } from "react-native";
import { useFormikContext } from "formik";
import SectionTitle from "@/components/common/SectionTitle";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import { FormValues } from "./FormTypes";

export default function ClassTypeSection() {
  const { setFieldValue, values } = useFormikContext<FormValues>();

  const handleClassTypeChange = (value: string) => {
    setFieldValue("classType", value);
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Class Type"
        description="What is your preferred session times"
      />

      <ToggleButtonsGroup
        items={CLASS_TYPES_ITEMS}
        value={values.classType}
        onValueChange={handleClassTypeChange}
        className="flex-1 px-6 py-3"
      />
    </View>
  );
}

const CLASS_TYPES_ITEMS = [
  { label: "Group Classes", value: "group" },
  { label: "Private Sessions", value: "private" },
];
