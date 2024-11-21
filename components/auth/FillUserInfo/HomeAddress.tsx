import { View } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

interface Props {}

export default function HomeAddress({}: Props) {
  return (
    <SectionContainerWithTitle title="Home Address">
      <View>
        <InputField<FormValues>
          label="District"
          name="homeDistrict"
          className="rounded-b-none"
        />
        <InputField<FormValues>
          label="City"
          name="homeCity"
          className="-my-0.5 rounded-none"
        />
        <InputField<FormValues>
          label="Home Address"
          name="homeAddress"
          className="rounded-t-none"
        />
      </View>
    </SectionContainerWithTitle>
  );
}
