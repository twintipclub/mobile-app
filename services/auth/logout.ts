import { LogoutResponse } from "./LogouResponse";
import { api } from "@/services/api";

export const logout = async () => {
  const response = await api<LogoutResponse>("/auth/logout", {
    method: "DELETE",
  });

  return response;
};
