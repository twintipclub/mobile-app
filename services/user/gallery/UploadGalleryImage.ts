import { createBlobFromImage } from "@/lib/createBlobFromImage";
import {
  UploadGalleryImageResponse,
  UploadGalleryImageType,
} from "./UploadGalleryImageTypes";
import { api } from "@/services/api";

export const UploadGalleryImage = async ({
  file,
  childId,
}: UploadGalleryImageType): Promise<UploadGalleryImageResponse> => {
  const imageBlob = await createBlobFromImage(file);
  if (!imageBlob) throw new Error("Failed to create Blob from image");

  const formData = new FormData();
  formData.append("file", imageBlob, file.fileName || "image.jpg");
  console.log(formData instanceof FormData);

  const response = await api<UploadGalleryImageResponse>(
    `/athletes/${childId}/images`,
    {
      method: "POST",
      body: formData,
    },
  );

  console.log(response);

  return response;
};
