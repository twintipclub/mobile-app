import { useCallback, useState } from "react";
import {
  ExternalPathString,
  RelativePathString,
  router,
  useLocalSearchParams,
} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import OTP from "@/components/auth/otp/ui";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";

interface EmailOTPProps {
  mutationKey: string[];
  mutationFn: (variables: {
    otp: string;
    email: string;
  }) => Promise<Partial<User>>;
  isAuth?: boolean;
  sendNewOtpMutationFn: (email: string) => Promise<any>;
}

export default function EmailOTP({
  isAuth,
  mutationKey,
  mutationFn,
  sendNewOtpMutationFn,
}: EmailOTPProps) {
  const { email, successPath } = useLocalSearchParams<{
    email: string;
    successPath: RelativePathString | ExternalPathString;
  }>();
  const [showProceedButton, setShowProceedButton] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isInValid, setIsInValid] = useState(false);
  const { patchUser, user } = useUser();
  const { mutate } = useApiMutation({
    mutationKey,
    mutationFn,
  });
  const { mutate: sendNewOtpMutate } = useApiMutation({
    mutationKey: ["send-new-otp"],
    mutationFn: sendNewOtpMutationFn,
  });

  const validateOtp = useCallback(
    (otp: string) => {
      mutate(
        { otp, email },
        {
          onSuccess: async (data) => {
            console.log(data);
            if (data.token) {
              await AsyncStorage.setItem(
                "userToken",
                JSON.stringify(data.token),
              );
              await AsyncStorage.setItem("token", JSON.stringify(data.token));
            }
            patchUser(data);
            setShowProceedButton(true);
            setIsValid(true);
          },
          onError: (error) => {
            setIsInValid(true);
          },
        },
      );
    },
    [mutate, patchUser, email],
  );

  const handleSendNewOtp = useCallback(() => {
    sendNewOtpMutate(email);
  }, [sendNewOtpMutate, email]);

  const handleProceed = () => {
    if (isAuth && user?.firstName) router.replace("/home");
    else
      router.replace({
        pathname: successPath,
        params: { email, emailOTPSuccess: "true" },
      });
  };

  const handleIncompleteOtp = useCallback(() => {
    setIsValid(false);
    setIsInValid(false);
  }, []);

  return (
    <OTP
      title="Verify Email Address"
      description={`We have sent you an email with a code to ${email}`}
      isValid={isValid}
      isInValid={isInValid}
      validateOtp={validateOtp}
      onIncompleteOtp={handleIncompleteOtp}
      onSendNewOtp={handleSendNewOtp}
      onProceed={handleProceed}
      showProceedButton={showProceedButton}
    />
  );
}
