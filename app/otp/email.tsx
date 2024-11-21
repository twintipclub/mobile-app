import { useCallback, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import OTP from "@/components/auth/otp";

interface Props {}

export default function Email({}: Props) {
  const { email, successPath } = useLocalSearchParams<{
    email: string;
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
      params: { email, emailOTPSuccess: "true" },
    });
  };

  return (
    <OTP
      title="Verify Email Address"
      description={`We have sent you an email with a code to ${email}`}
      validateOtp={validateOtp}
      onSuccess={handleSuccess}
      onFail={handleFail}
      onSendNewOtp={handleSendNewOtp}
      onProceed={handleProceed}
      showProceedButton={showProceedButton}
    />
  );
}
