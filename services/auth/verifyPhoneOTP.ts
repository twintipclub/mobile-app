import { mapVerifyOTPResponseToUserProfile } from "@/lib/mappers/profile/mapVerifyOTPResponseToUserProfile";
import { preparePhoneNumber } from "@/lib/preparePhoneNumber";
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
  const response = await api<VerifyOTPResponse>("/auth/otp", {
    method: "POST",
    body: JSON.stringify({ otp, phone: preparePhoneNumber(phone) }),
  });

  return mapVerifyOTPResponseToUserProfile(response);
};
