import EmailOTP from "@/components/auth/otp/EmailOTP";
import { loginWithEmail } from "@/services/auth/loginWithEmail";
import { verifyEmailOTP } from "@/services/auth/verifyEmailOTP";

export default function Email() {
  return (
    <EmailOTP
      mutationKey={["verify-auth-email-otp"]}
      mutationFn={verifyEmailOTP}
      sendNewOtpMutationFn={loginWithEmail}
      isAuth
    />
  );
}
