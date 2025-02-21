import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Formik } from "formik";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import AccountDelete from "@/components/profile/LoginAndSecurity/AccountDelete";
import ChangeEmail from "@/components/profile/LoginAndSecurity/ChangeEmail";
import ChangePhoneNumber from "@/components/profile/LoginAndSecurity/ChangePhoneNumber";
import { useUser } from "@/store/user-context";

export interface FormValues {
  email?: string;
  phone?: string;
}

export default function LoginAndSecurity() {
  const { emailOTPSuccess, phoneOTPSuccess } = useLocalSearchParams<{
    emailOTPSuccess: string;
    phoneOTPSuccess: string;
  }>();
  const [emailSuccessShown, setEmailSuccessShown] = useState(false);
  const [phoneSuccessShown, setPhoneSuccessShown] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    let emailTimeout: NodeJS.Timeout;
    let phoneTimeout: NodeJS.Timeout;

    if (emailOTPSuccess === "true") {
      setEmailSuccessShown(true);
      emailTimeout = setTimeout(() => {
        setEmailSuccessShown(false);
        router.setParams({ emailOTPSuccess: "" });
      }, 2000);
    }
    if (phoneOTPSuccess === "true") {
      setPhoneSuccessShown(true);
      phoneTimeout = setTimeout(() => {
        setPhoneSuccessShown(false);
        router.setParams({ phoneOTPSuccess: "" });
      }, 2000);
    }

    return () => {
      if (emailTimeout) clearTimeout(emailTimeout);
      if (phoneTimeout) clearTimeout(phoneTimeout);
    };
  }, [emailOTPSuccess, phoneOTPSuccess]);

  if (user?.role === "athlete") return null;

  const handleGoBack = () => {
    router.push("/profile");
  };

  return (
    <ScreenContainer className="gap-8">
      <TitleHeader title="Login and security" onGoBack={handleGoBack} />
      <Formik
        initialValues={{ email: user?.email, phone: user?.phone }}
        enableReinitialize
        onSubmit={() => {}}
      >
        <View className="justify-between flex-1">
          <View className="gap-5">
            <ChangeEmail />
            <ChangePhoneNumber />
            <AccountDelete />
          </View>

          {emailSuccessShown && (
            <Text className="bg-black text-white py-3 px-6 rounded-lg shadow-[0px_4px_4px_]">
              Email Changed
            </Text>
          )}
          {phoneSuccessShown && (
            <Text className="bg-black text-white py-3 px-6 rounded-lg shadow-[0px_4px_4px_#00000040]">
              Phone Changed
            </Text>
          )}
        </View>
      </Formik>
    </ScreenContainer>
  );
}
