import { ImagePickerAsset } from "expo-image-picker";

export const createBlobFromImage = async (imageData: ImagePickerAsset) => {
  try {
    // Fetch the image from the URI
    const response = await fetch(imageData.uri);

    // Convert the response to a Blob
    const blob = await response.blob();
    return blob;
  } catch (error) {
    throw new Error("Failed to create Blob:" + error);
  }
};
