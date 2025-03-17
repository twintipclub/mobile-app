import { mapProfileResponseToUserProfile } from "@/lib/mappers/profile/mapProfileResponseToUserProfile";
import { ProfileResponse } from "./ProfileResponse";
import { api } from "@/services/api";

export const getMe = async () => {
  const response = await api<ProfileResponse>(`/me`, {
    method: "GET",
  });

  return mapProfileResponseToUserProfile(response);
};
