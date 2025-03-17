import { UploadGalleryResponse, UploadGalleryType } from "./UploadGalleryTypes";
import { api } from "@/services/api";

export const UploadGallery = async ({
  files,
  childId,
}: UploadGalleryType): Promise<UploadGalleryResponse> => {
  const formData = new FormData();
  files.forEach((imageAsset) => {
    formData.append("files[]", {
      uri: imageAsset.uri,
      type:
        imageAsset.mimeType ||
        (imageAsset.uri.endsWith(".mp4") ? "video/mp4" : "image/jpeg"),
      name:
        imageAsset.fileName ||
        (imageAsset.uri.endsWith(".mp4") ? "video.mp4" : "image.jpg"),
    } as any);
  });

  const response = await api<UploadGalleryResponse>(
    `/athletes/${childId}/images`,
    {
      method: "POST",
      body: formData,
    },
  );

  return response;
};
