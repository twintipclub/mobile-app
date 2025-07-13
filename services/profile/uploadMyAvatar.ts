import { ImagePickerAsset } from "expo-image-picker";
import { api } from "@/services/api";

export interface UploadMyAvatarType {
  file: ImagePickerAsset;
}

interface UploadMyAvatarResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      thumb: string;
      avatar: string;
    };
  };
}

export const uploadMyAvatar = async ({
  file,
}: UploadMyAvatarType): Promise<UploadMyAvatarResponse> => {
  const formData = new FormData();
  formData.append("file", {
    uri: file.uri,
    type:
      file.mimeType && file.mimeType.startsWith("image/")
        ? file.mimeType
        : "image/jpeg",
    name: file.fileName || "image.jpg",
  } as any);

  const response = await api<UploadMyAvatarResponse>(`/me/avatar`, {
    method: "POST",
    body: formData,
  });
  console.log("UploadMyAvatar response:", response);
  return response;
};
