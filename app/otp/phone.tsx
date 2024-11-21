import { useCallback, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import OTP from "@/components/auth/otp";

interface Props {}

export default function Phone({}: Props) {
  const { phone, successPath } = useLocalSearchParams<{
    phone: string;
    successPath: string;
  }>();
  const [showProceedButton, setShowProceedButton] = useState(false);

  const validateOtp = useCallback((otp: string) => otp === "1234", []);
  const handleSuccess = useCallback(() => {
    setShowProceedButton(true);
  }, []);
  const handleFail = useCallback(() => {}, []);
  const handleSendNewOtp = useCallback(() => {}, []);

  const handleProceed = () => {
    // FIXME: fix type issue
    router.push({
      pathname: successPath,
      params: { phone, phoneOTPSuccess: "true" },
    });
  };

  return (
    <OTP
      title="Verify phone number"
      description={`We have sent you an sms with a code to the number ${phone}`}
      validateOtp={validateOtp}
      onSuccess={handleSuccess}
      onFail={handleFail}
      onSendNewOtp={handleSendNewOtp}
      onProceed={handleProceed}
      showProceedButton={showProceedButton}
    />
  );
}
