import { LoginResponse } from "./LoginResponse";
import { api } from "@/services/api";

export const loginWithPhoneNumber = async (phone: string) => {
  const response = await api<LoginResponse>("/auth/phone", {
    method: "POST",
    body: JSON.stringify({ phone }),
  });

  return response;
};
