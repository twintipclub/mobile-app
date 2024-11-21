import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { ImageItem } from "@/components/gallery/types";

interface UseImagePickerResult {
  pickImage: () => Promise<ImageItem | null>;
  requestPermission: () => Promise<boolean>;
}

export const useImagePicker = (): UseImagePickerResult => {
  const requestPermission = async (): Promise<boolean> => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Required",
        "You need to allow access to your photos to use this feature.",
        [{ text: "OK" }],
      );
      return false;
    }
    return true;
  };

  const pickImage = async (): Promise<ImageItem | null> => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return null;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0].uri;
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image from gallery" + error, [
        { text: "OK" },
      ]);
    }
    return null;
  };

  return { pickImage, requestPermission };
};
