import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

interface UseImagePickerResult {
  pickImage: () => Promise<ImagePicker.ImagePickerAsset | undefined>;
  pickMultipleImages: () => Promise<ImagePicker.ImagePickerAsset[] | undefined>;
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

  const pickImage = async (): Promise<
    ImagePicker.ImagePickerAsset | undefined
  > => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return undefined;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images", "videos"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0];
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image from gallery" + error, [
        { text: "OK" },
      ]);
    }
    return undefined;
  };

  const pickMultipleImages = async (): Promise<
    ImagePicker.ImagePickerAsset[]
  > => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return [];

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images", "videos"],
        allowsMultipleSelection: true,
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets) {
        return result.assets;
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick images from gallery" + error, [
        { text: "OK" },
      ]);
    }
    return [];
  };

  return { pickImage, pickMultipleImages, requestPermission };
};
