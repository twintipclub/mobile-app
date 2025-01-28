import { ImagePickerAsset } from "expo-image-picker";

export interface UploadGalleryImageType {
  file: ImagePickerAsset;
  childId: number;
}
export interface UploadGalleryImageResponse {
  type: string;
  id: number;
  attributes: {
    url: string;
  };
}
