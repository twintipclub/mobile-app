import { ImagePickerAsset } from "expo-image-picker";

export interface UploadGalleryType {
  files: ImagePickerAsset[];
  childId: number;
}
export interface UploadGalleryResponse {
  type: string;
  id: number;
  attributes: {
    url: string;
  };
}
