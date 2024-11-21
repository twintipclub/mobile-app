import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Formik } from "formik";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import ChangeEmail from "@/components/profile/LoginAndSecurity/ChangeEmail";
import ChangePhoneNumber from "@/components/profile/LoginAndSecurity/ChangePhoneNumber";

export interface FormValues {
  email?: string;
  phone?: string;
}

interface Props {}

export default function LoginAndSecurity({}: Props) {
  const { emailOTPSuccess, phoneOTPSuccess } = useLocalSearchParams<{
    emailOTPSuccess: string;
    phoneOTPSuccess: string;
  }>();

  const handleGoBack = () => {
    router.push("/profile");
  };

  return (
    <ScreenContainer className="gap-8">
      <TitleHeader title="Login and security" onGoBack={handleGoBack} />
      <Formik
        initialValues={{ email: "john@Doe.com", phone: "3123456" }}
        onSubmit={() => {}}
      >
        <View className="justify-between flex-1">
          <View className="gap-5">
            <ChangeEmail />
            <ChangePhoneNumber />
          </View>

          {emailOTPSuccess === "true" && (
            <Text className="bg-black text-white py-3 px-6 rounded-lg shadow-[0px_4px_4px_]">
              Email Changed
            </Text>
          )}
          {phoneOTPSuccess === "true" && (
            <Text className="bg-black text-white py-3 px-6 rounded-lg shadow-[0px_4px_4px_#00000040]">
              Phone Changed
            </Text>
          )}
        </View>
      </Formik>
    </ScreenContainer>
  );
}
