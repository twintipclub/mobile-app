import { Text } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

interface Props {
  validateEmailOnMount?: boolean;
  validatePhoneOnMount?: boolean;
}

export default function ContactInfo({
  validateEmailOnMount,
  validatePhoneOnMount,
}: Props) {
  return (
    <SectionContainerWithTitle title="Contact info">
      <InputField<FormValues>
        label="Phone number"
        name="phone"
        Icon={<MaterialIcons name="local-phone" size={24} color="#C4C4C4" />}
        inputClassName="w-[90px]"
        type="phone"
        inputMode="numeric"
        validateOnMount={validatePhoneOnMount}
      />
      <InputField<FormValues>
        label="Email"
        name="email"
        Icon={<Ionicons name="mail" size={24} color="#C4C4C4" />}
        validateOnMount={validateEmailOnMount}
      />

      <Text className="text-sm font-roboto-400 leading-4">
        We’ll send you confirmations and receipts
      </Text>
    </SectionContainerWithTitle>
  );
}
