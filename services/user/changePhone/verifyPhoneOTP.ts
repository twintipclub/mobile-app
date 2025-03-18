import { mapVerifyOTPResponseToUserProfile } from "@/lib/mappers/profile/mapVerifyOTPResponseToUserProfile";
import { VerifyOTPResponse } from "@/services/@types/verifyOTPResponse";
import { api } from "@/services/api";

export const verifyPhoneOTP = async ({
  otp,
  phone,
}: {
  otp: string;
  phone: string;
}) => {
  // Call the API to verify the OTP
  const response = await api<VerifyOTPResponse>("/user/new-phone/confirm", {
    method: "POST",
    body: JSON.stringify({ otp, newPhone: phone }),
  });

  return mapVerifyOTPResponseToUserProfile(response);
};
