import { useCallback, useState } from "react";
import {
  ExternalPathString,
  RelativePathString,
  router,
  useLocalSearchParams,
} from "expo-router";
import { preparePhoneNumber } from "@/lib/preparePhoneNumber";
import AsyncStorage from "@react-native-async-storage/async-storage";
import OTP from "@/components/auth/otp/ui";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";

interface phoneOTPProps {
  mutationKey: string[];
  mutationFn: (variables: {
    otp: string;
    phone: string;
  }) => Promise<Partial<User>>;
  isAuth?: boolean;
}

export default function PhoneOTP({
  mutationKey,
  mutationFn,
  isAuth,
}: phoneOTPProps) {
  const { phone, successPath } = useLocalSearchParams<{
    phone: string;
    successPath: RelativePathString | ExternalPathString;
  }>();
  const [showProceedButton, setShowProceedButton] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isInValid, setIsInValid] = useState(false);
  const { mutate } = useApiMutation({
    mutationKey,
    mutationFn,
  });
  const { patchUser, user } = useUser();

  const validateOtp = useCallback(
    (otp: string) => {
      mutate(
        { otp, phone: preparePhoneNumber(phone) },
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
    [mutate, patchUser, phone],
  );

  const handleSendNewOtp = useCallback(() => {}, []);

  const handleProceed = () => {
    if (isAuth && user?.firstName) router.replace("/home");
    else
      router.replace({
        pathname: successPath,
        params: { phone, phoneOTPSuccess: "true" },
      });
  };

  const handleIncompleteOtp = useCallback(() => {
    setIsValid(false);
    setIsInValid(false);
  }, []);

  return (
    <OTP
      title="Verify phone number"
      description={`We have sent you an sms with a code to the number ${phone}`}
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
