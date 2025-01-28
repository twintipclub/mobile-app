import React, { RefObject } from "react";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import * as Yup from "yup";
import SheetHeader from "@/components/booking/checkout/Modals/CardDetails/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import TwinButton from "@/components/common/TwinButton";
import InputField from "@/components/form/InputField";

interface PaymentMethodSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  setCreditCard: (cardNumber: string) => void;
}

const CardDetails: React.FC<PaymentMethodSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  setCreditCard,
}) => {
  // Validation Schema
  const validationSchema = Yup.object().shape({
    cardNumber: Yup.string()
      .matches(/^[0-9]{13,19}$/, "Invalid card number")
      .required("Card number is required"),
    expiryDate: Yup.string()
      .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry date (MM/YY)")
      .required("Expiry date is required"),
    cvvNumber: Yup.string()
      .matches(/^\d{3,4}$/, "Invalid CVV")
      .required("CVV number is required"),
  });

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      <Formik
        initialValues={{
          cardNumber: "",
          expiryDate: "",
          cvvNumber: "",
        }}
        // validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Submitted values:", values);
          handleClose();
          setCreditCard(values.cardNumber);
        }}
      >
        {({ handleSubmit }) => (
          <View className={`mt-8`}>
            <View className={`mb-8`}>
              <InputField
                label="Card number"
                name="cardNumber"
                className="rounded-b-none -mb-0.5"
                labelClassName="w-80"
              />
              <View className="flex-row">
                <InputField
                  label="Expiry Date"
                  name="expiryDate"
                  className="rounded-none rounded-bl-xl w-5/12 -mr-0.5"
                  inputMode="numeric"
                />
                <InputField
                  label="Cvv Number"
                  name="cvvNumber"
                  className="rounded-none rounded-br-xl grow"
                  inputClassName="w-[68px]"
                  inputMode="numeric"
                />
              </View>
            </View>
            {/* Confirm Button */}
            <TwinButton onPress={handleSubmit}>Confirm</TwinButton>
          </View>
        )}
      </Formik>
    </ActionSheet>
  );
};

export default CardDetails;
