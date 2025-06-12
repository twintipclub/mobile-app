import { mapChangeVerifyOTPResponseToUserProfile } from "@/lib/mappers/profile/mapChangeVerifyOTPResponseToUserProfile";
import { ChangeVerifyOTPResponse } from "@/services/@types/verifyOTPResponse";
import { api } from "@/services/api";

export const verifyEmailOTP = async ({
  otp,
  email,
}: {
  otp: string;
  email: string;
}) => {
  // Call the API to verify the OTP
  const response = await api<ChangeVerifyOTPResponse>(
    "/user/new-email/confirm",
    {
      method: "POST",
      body: JSON.stringify({ otp, newEmail: email }),
    },
  );

  return mapChangeVerifyOTPResponseToUserProfile(response);
};
