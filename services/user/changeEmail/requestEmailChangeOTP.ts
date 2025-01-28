import { api } from "@/services/api";

export interface RequestEmailOtp {
  newEmail: string;
}

export interface RequestEmailOtpResponse {
  success: boolean;
}

export const requestEmailChangeOTP = async ({
  newEmail,
}: RequestEmailOtp): Promise<RequestEmailOtpResponse> => {
  const response = await api<RequestEmailOtpResponse>("/user/new-email", {
    method: "POST",
    body: JSON.stringify({ newEmail }),
  });
  return response;
};
