import { mapVerifyOTPResponseToUserProfile } from "@/lib/mappers/profile/mapVerifyOTPResponseToUserProfile";
import { VerifyOTPResponse } from "@/services/@types/verifyOTPResponse";
import { api } from "@/services/api";

export const verifyEmailOTP = async ({
  otp,
  email,
}: {
  otp: string;
  email: string;
}) => {
  // Call the API to verify the OTP
  const response = await api<VerifyOTPResponse>("/user/confirm-new-email", {
    method: "POST",
    body: JSON.stringify({ otp, newEmail: email }),
  });

  return mapVerifyOTPResponseToUserProfile(response);
};
