import { Text, View } from "react-native";
import { Checkbox } from "react-native-paper";
import { FormValues } from "@/app/fill-user-info";
import { useFormikContext } from "formik";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

interface Props {}

export default function SeasonalAddress({}: Props) {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  return (
    <SectionContainerWithTitle title="Seasonal Address">
      <View>
        <InputField<FormValues>
          label="District"
          name="seasonalDistrict"
          className="rounded-b-none"
        />
        <InputField<FormValues>
          label="City"
          name="seasonalCity"
          className="-my-0.5 rounded-none"
        />
        <InputField<FormValues>
          label="Home Address"
          name="seasonalAddress"
          className="rounded-t-none"
        />
      </View>

      <View className="flex-row justify-between items-center p-4">
        <Text className="text-sm font-roboto-500 tracking-wide leading-[16.4px] font-medium">
          Not Applicable
        </Text>
        <Checkbox
          status={values.seasonalNotApplicable ? "checked" : "unchecked"}
          onPress={() =>
            setFieldValue(
              "seasonalNotApplicable",
              !values.seasonalNotApplicable,
            )
          }
          color="#000"
        />
      </View>
    </SectionContainerWithTitle>
  );
}
