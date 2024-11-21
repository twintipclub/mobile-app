import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";
import { getEmailValidationSchema } from "@/lib/getEmailValidationSchema";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import * as Yup from "yup";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import InputField from "@/components/form/InputField";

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
  const handleSubmit = (values: FormValues) => {
    console.log(values);
    handleClose();
    router.push({
      pathname: "/otp/email",
      params: {
        email: values.email,
        successPath: "/profile/settings/login-and-security",
      },
    });
  };

  return (
    <ActionSheet BottomSheetModalRef={ref} handleSheetChanges={() => {}}>
      <View className="gap-8">
        <ActionSheetTitle
          title="Login or Sign up"
          handleSheetClose={handleClose}
        />
        <Formik
          initialValues={{ email: "", isValidationTriggered: true }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          {({ isValid, handleSubmit }) => (
            <View className="gap-8">
              <View className="gap-4">
                <InputField<FormValues>
                  Icon={<Ionicons name="mail" size={24} color="#C4C4C4" />}
                  name="email"
                  label="Email"
                  inputClassName="w-[200px]"
                />
                <Text className="text-sm leading-[16.4px] font-roboto-400">
                  We will send you an OTP to confirm your email
                </Text>
              </View>

              <Button
                mode="contained"
                contentStyle={{ height: 56 }}
                theme={{ roundness: 100 }}
                disabled={!isValid}
                onPress={() => handleSubmit()}
              >
                Continue
              </Button>
            </View>
          )}
        </Formik>
      </View>
    </ActionSheet>
  );
});
