import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { getPhoneValidationSchema } from "@/lib/validation-schemas/getPhoneNumberValidationSchema";
import { MaterialIcons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import * as Yup from "yup";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import { requestPhoneChangeOTP } from "@/services/user/changePhone/requestPhoneChangeOTP";
import { useApiMutation } from "@/hooks/useApiMutation";
import { preparePhoneNumber } from "@/lib/preparePhoneNumber";

interface FormValues {
  phone: string;
}

const validationSchema = Yup.object().shape({
  phone: getPhoneValidationSchema().required("Phone Number is required"),
});

interface Props {
  handleClose: () => void;
}

export default forwardRef(function ChangePhoneNumberFormSheet(
  { handleClose }: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const { mutate } = useApiMutation({
    mutationKey: ["request-number-opt"],
    mutationFn: requestPhoneChangeOTP,
  });
  const handleSubmit = (
    values: FormValues,
    setErrors: (errors: { [phone: string]: string }) => void,
  ) => {
    mutate(
      {
        newPhone: preparePhoneNumber(values.phone),
      },
      {
        onSuccess: (data) => {
          console.log("Success from handle Submit", values, data);
          handleClose();
          router.push({
            pathname: "/otp/change/phone",
            params: {
              phone: values.phone,
              successPath: "/profile/settings/login-and-security",
            },
          });
        },
        onError: (error) => {
          console.log(error);
          setErrors({ phone: "Incorrect" });
          Toast.show("Incorrect", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "red",
            textColor: "white",
          });
        },
      },
    );
  };

  return (
    <ActionSheet BottomSheetModalRef={ref} handleSheetChanges={() => {}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="gap-8">
          <ActionSheetTitle
            title="Login or Sign up"
            handleSheetClose={handleClose}
          />
          <Formik
            initialValues={{ phone: "", isValidationTriggered: true }}
            initialErrors={{ phone: "Phone Number is required" }}
            onSubmit={(values, { setErrors }) =>
              handleSubmit(values, setErrors)
            }
            validationSchema={validationSchema}
          >
            {({ isValid, handleSubmit }) => (
              <View className="gap-8">
                <View className="gap-4">
                  <InputField<FormValues>
                    Icon={
                      <MaterialIcons
                        name="local-phone"
                        size={24}
                        color="#C4C4C4"
                      />
                    }
                    name="phone"
                    type="phone"
                    label="Phone Number"
                    inputMode="numeric"
                  />
                  <Text className="text-sm leading-[16.4px] font-roboto-400">
                    We will send you an OTP to confirm your number
                  </Text>
                </View>

                <Button
                  mode="contained"
                  containerClassName="bg-primary-500"
                  disabled={!isValid}
                  onPress={handleSubmit}
                >
                  Continue
                </Button>
              </View>
            )}
          </Formik>
        </View>
      </KeyboardAvoidingView>
    </ActionSheet>
  );
});
