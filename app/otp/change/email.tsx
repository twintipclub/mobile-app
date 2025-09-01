import EmailOTP from "@/components/auth/otp/EmailOTP";
import { requestEmailChangeOTP } from "@/services/user/changeEmail/requestEmailChangeOTP";
import { verifyEmailOTP } from "@/services/user/changeEmail/verifyEmailOTP";

export default function Email() {
  return (
    <EmailOTP
      mutationKey={["verify-change-email-otp"]}
      mutationFn={verifyEmailOTP}
      sendNewOtpMutationFn={(email) =>
        requestEmailChangeOTP({ newEmail: email })
      }
    />
  );
}
