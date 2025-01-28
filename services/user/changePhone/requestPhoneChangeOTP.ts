import { api } from "@/services/api";

export interface postPhoneOtp {
  newPhone: string;
}
export interface postPhoneOtpResponse {
  success: boolean;
}

export const requestPhoneChangeOTP = async ({
  newPhone,
}: postPhoneOtp): Promise<postPhoneOtpResponse> => {
  const response = await api<postPhoneOtpResponse>("/user/new-phone", {
    method: "POST",
    body: JSON.stringify({ newPhone }),
  });
  console.log("response from function request changePhone ", response);
  return response;
};
