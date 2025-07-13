import { mapProfileResponseToUserProfile } from "@/lib/mappers/profile/mapProfileResponseToUserProfile";
import { ProfileResponse } from "./ProfileResponse";
import { api } from "@/services/api";

interface Profile {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  birthdate?: string;
  nationality: string;
  district: string;
  city: string;
  address: string;
}

export const patchProfile = async ({ profile }: { profile: Profile }) => {
  const response = await api<ProfileResponse>(`/me`, {
    method: "PUT",
    body: JSON.stringify({ data: profile }),
  });
  console.log("Patch Profile Response:", response);
  
  return mapProfileResponseToUserProfile(response);
};

// export const patchProfile = async ({
//   id,
//   profile,
// }: {
//   id: number;
//   profile: Profile;
// }) => {
//   const response = await api<ProfileResponse>(`/profiles/${id}`, {
//     method: "PUT",
//     body: JSON.stringify({ data: profile }),
//   });

//   return mapProfileResponseToUserProfile(response);
// };