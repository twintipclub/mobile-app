import { LoginResponse } from "./LoginResponse";
import { api } from "@/services/api";

// this is not a real OTP service, I add it as placeholder
export const loginWithEmail = async (email: string) => {
  const response = await api<LoginResponse>("/auth/email", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

  return response;
};
