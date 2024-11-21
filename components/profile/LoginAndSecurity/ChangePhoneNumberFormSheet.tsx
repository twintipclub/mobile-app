import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";
import { getPhoneValidationSchema } from "@/lib/getPhoneNumberValidationSchema";
import { MaterialIcons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import * as Yup from "yup";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import InputField from "@/components/form/InputField";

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
  const handleSubmit = (values: FormValues) => {
    console.log(values);
    handleClose();
    router.push({
      pathname: "/otp/phone",
      params: {
        phone: values.phone,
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
          initialValues={{ phone: "", isValidationTriggered: true }}
          onSubmit={handleSubmit}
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
                  inputClassName="w-[55px]"
                />
                <Text className="text-sm leading-[16.4px] font-roboto-400">
                  We will send you an OTP to confirm your number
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
