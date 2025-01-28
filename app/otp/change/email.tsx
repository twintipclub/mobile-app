import EmailOTP from "@/components/auth/otp/EmailOTP";
import { verifyEmailOTP } from "@/services/user/changeEmail/verifyEmailOTP";

export default function Email() {
  return (
    <EmailOTP
      mutationKey={["verify-change-email-otp"]}
      mutationFn={verifyEmailOTP}
    />
  );
}
