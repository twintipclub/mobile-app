import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { getEmailValidationSchema } from "@/lib/validation-schemas/getEmailValidationSchema";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import * as Yup from "yup";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import { requestEmailChangeOTP } from "@/services/user/changeEmail/requestEmailChangeOTP";
import { useApiMutation } from "@/hooks/useApiMutation";

interface FormValues {
  email: string;
}

const validationSchema = Yup.object().shape({
  email: getEmailValidationSchema().required("Email is required"),
});

interface Props {
  handleClose: () => void;
}

export default forwardRef(function ChangeEmailFormSheet(
  { handleClose }: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const { mutate } = useApiMutation({
    mutationKey: ["request-number-otp"],
    mutationFn: requestEmailChangeOTP,
  });
  const handleSubmit = (
    values: FormValues,
    setErrors: (errors: { [email: string]: string }) => void,
  ) => {
    console.log(values);
    mutate(
      {
        newEmail: values.email,
      },
      {
        onSuccess: (data, values) => {
          console.log("success from changeEmailOtp", data, values);
          handleClose();
          router.push({
            pathname: "/otp/change/email",
            params: {
              email: values.newEmail,
              successPath: "/profile/settings/login-and-security",
            },
          });
        },
        onError: (error) => {
          console.log(error);
          setErrors({ email: "incorrect , please Try again Later" });
          Toast.show("Incorrect, please try again later", {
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
            initialValues={{ email: "", isValidationTriggered: true }}
            initialErrors={{ email: "Email is required" }}
            onSubmit={(values, { setErrors }) =>
              handleSubmit(values, setErrors)
            }
            validationSchema={validationSchema}
          >
            {({ isValid, handleSubmit }) => (
              <View className="gap-8">
                <View className="gap-4">
                  <InputField<FormValues>
                    Icon={<Ionicons name="mail" size={24} color="#C4C4C4" />}
                    name="email"
                    label="Email"
                  />
                  <Text className="text-sm leading-[16.4px] font-roboto-400">
                    We will send you an OTP to confirm your email
                  </Text>
                </View>

                <Button
                  mode="contained"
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
