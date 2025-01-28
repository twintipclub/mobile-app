import { mapProfileResponseToUserProfile } from "@/lib/mappers/profile/mapProfileResponseToUserProfile";
import { ProfileResponse } from "./ProfileResponse";
import { api } from "@/services/api";

export const getProfile = async ({ id }: { id: number | string }) => {
  const response = await api<ProfileResponse>(`/profiles/${id}`, {
    method: "GET",
  });

  return mapProfileResponseToUserProfile(response);
};
