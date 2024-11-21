import { Text, View } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

interface Props {}

const OptionalText = () => (
  <Text className="text-xs font-roboto-500 font-medium leading-3 text-[#C4C4C4]">
    Optional
  </Text>
);

export default function Address({}: Props) {
  return (
    <SectionContainerWithTitle title="Address">
      <View>
        <InputField<FormValues>
          label="District"
          name="district"
          className="rounded-b-none"
          Icon={<OptionalText />}
        />
        <InputField<FormValues>
          label="City"
          name="city"
          className="-my-0.5 rounded-none"
          Icon={<OptionalText />}
        />
        <InputField<FormValues>
          label="Home Address"
          name="homeAddress"
          className="rounded-t-none"
          Icon={<OptionalText />}
        />
      </View>
    </SectionContainerWithTitle>
  );
}
