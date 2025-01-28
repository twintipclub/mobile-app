import PhoneOTP from "@/components/auth/otp/PhoneOTP";
import { verifyPhoneOTP } from "@/services/user/changePhone/verifyPhoneOTP";

export default function Phone() {
  return (
    <PhoneOTP
      mutationKey={["verify-change-phone-otp"]}
      mutationFn={verifyPhoneOTP}
    />
  );
}
