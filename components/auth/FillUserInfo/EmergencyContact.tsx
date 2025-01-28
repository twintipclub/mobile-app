import { View } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import { MaterialIcons } from "@expo/vector-icons";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

export default function EmergencyContact() {
  return (
    <SectionContainerWithTitle title="Emergency contact">
      <View>
        <InputField<FormValues>
          label="Emergency contact full name"
          name="emergencyName"
          className="rounded-b-none -mb-0.5"
          labelClassName="w-80"
        />
        <View className="flex-row">
          <InputField<FormValues>
            label="Country Code"
            name="emergencyCountryCode"
            className="rounded-none rounded-bl-xl w-5/12 -mr-0.5"
            inputMode="numeric"
            type="number"
          />
          <InputField<FormValues>
            label="Phone Number"
            name="emergencyPhone"
            className="rounded-none rounded-br-xl grow"
            inputClassName="w-[68px]"
            inputMode="numeric"
            type="number"
            Icon={
              <MaterialIcons name="local-phone" size={24} color="#C4C4C4" />
            }
          />
        </View>
      </View>
    </SectionContainerWithTitle>
  );
}
