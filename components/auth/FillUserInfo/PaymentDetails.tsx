import { View } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";

export default function PaymentDetails() {
  return (
    <SectionContainerWithTitle title="Payment Details">
      <View>
        <InputField<FormValues>
          label="Bank Name"
          name="bankName"
          className="rounded-b-none"
        />
        <InputField<FormValues>
          label="IBAN"
          name="iban"
          className="-my-0.5 rounded-none"
          inputMode="numeric"
          type="number"
        />
        <InputField<FormValues>
          label="Account Number"
          name="bankAccountNumber"
          className="rounded-t-none"
          inputMode="numeric"
          type="number"
        />
      </View>
    </SectionContainerWithTitle>
  );
}
