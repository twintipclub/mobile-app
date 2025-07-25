import PhoneOTP from "@/components/auth/otp/PhoneOTP";
import { requestPhoneChangeOTP } from "@/services/user/changePhone/requestPhoneChangeOTP";
import { verifyPhoneOTP } from "@/services/user/changePhone/verifyPhoneOTP";

export default function Phone() {
  return (
    <PhoneOTP
      mutationKey={["verify-change-phone-otp"]}
      mutationFn={verifyPhoneOTP}
      sendNewOtpMutationFn={(phone) =>
        requestPhoneChangeOTP({ newPhone: phone })
      }
    />
  );
}
