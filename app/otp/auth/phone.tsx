import PhoneOTP from "@/components/auth/otp/PhoneOTP";
import { loginWithPhoneNumber } from "@/services/auth/loginWithPhoneNumber";
import { verifyPhoneOTP } from "@/services/auth/verifyPhoneOTP";

export default function Phone() {
  return (
    <PhoneOTP
      mutationKey={["verify-auth-phone-otp"]}
      mutationFn={verifyPhoneOTP}
      isAuth
      sendNewOtpMutationFn={loginWithPhoneNumber}
    />
  );
}
