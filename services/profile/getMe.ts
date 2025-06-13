import { mapProfileResponseToUserProfile } from "@/lib/mappers/profile/mapProfileResponseToUserProfile";
import { api } from "@/services/api";

export const getMe = async () => {
  const response = await api<MeResponse>(`/me`, {
    method: "GET",
  });

  console.log("getMe response", response);

  return mapProfileResponseToUserProfile(response);
};
