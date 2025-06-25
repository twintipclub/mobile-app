import { useEffect, useRef } from "react";
import { Text } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useFormikContext } from "formik";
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
  const { values } = useFormikContext<FormValues>();
  const initialEmailEmpty = useRef(values.email === "");
  const initialPhoneEmpty = useRef(values.phone === "");

  const isEmailInitiallyEmpty = initialEmailEmpty.current;
  const isPhoneInitiallyEmpty = initialPhoneEmpty.current;

  console.log("values", values);
  return (
    <SectionContainerWithTitle title="Contact info">
      <InputField<FormValues>
        label="Phone number"
        name="phone"
        Icon={<MaterialIcons name="local-phone" size={24} color="#C4C4C4" />}
        type="phone"
        inputMode="numeric"
        validateOnMount={validatePhoneOnMount}
        readOnly={!isPhoneInitiallyEmpty} // Disable if phone has a value
      />
      <InputField<FormValues>
        label="Email"
        name="email"
        Icon={<Ionicons name="mail" size={24} color="#C4C4C4" />}
        validateOnMount={validateEmailOnMount}
        readOnly={!isEmailInitiallyEmpty} // Disable if email has a value
      />

      <Text className="text-sm font-roboto-400 leading-4">
        We’ll send you confirmations and receipts
      </Text>
    </SectionContainerWithTitle>
  );
}
