import { mapGalleryResponseToGallery } from "@/lib/mappers/user/mapGalleryResponseToGallery";
import { GalleryResponse } from "./GalleryResponse";
import { api } from "@/services/api";

export const getGallery = (athleteId: number | string) => async () => {
  const response = await api<GalleryResponse>(`/athletes/${athleteId}/images`, {
    method: "GET",
  });
  return mapGalleryResponseToGallery(response);
};
