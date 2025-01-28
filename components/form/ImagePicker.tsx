import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import * as ExpoImagePicker from "expo-image-picker";
import { useFormikContext } from "formik";
import { UploadIcon } from "@/constants/icons";

interface Props {
  name: string;
  instructions: string;
  imageSizeLimit?: number;
}

const defaultImageSizeLimit = 2000000; // 2MB
const BYTE_PER_MB = 1000000;

export default function ImagePicker<FormValues>({
  name,
  instructions,
  imageSizeLimit = defaultImageSizeLimit,
}: Props) {
  const { values, setFieldValue, errors } = useFormikContext<
    { [key: string]: string } & FormValues
  >();

  const pickMedia = async () => {
    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      allowsMultipleSelection: false,
      aspect: [18, 7],
      quality: 1,
    });

    if (!result.canceled) {
      const image = result.assets[0];
      if (image?.fileSize && image?.fileSize > imageSizeLimit)
        // 2MB
        return alert(
          `Image size should be less than ${imageSizeLimit / BYTE_PER_MB}MB`,
        );
      setFieldValue(name, result.assets[0].uri);
    }
  };

  const selectedMedia = values[name];

  return !selectedMedia ? (
    <TouchableOpacity
      onPress={pickMedia}
      className={`border ${errors[name] && values.isValidationTriggered ? "border-error-500" : "border-primary-500"} p-8 items-center justify-center transition-colors gap-2 rounded-xl`}
    >
      <UploadIcon width={48} height={48} />
      <Text className="text-center font-roboto-400 text-base leading-normal">
        {instructions}
      </Text>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity onPress={pickMedia}>
      <Image
        source={{ uri: selectedMedia }}
        style={{
          width: 360,
          height: 140,
          borderRadius: 12,
          objectFit: "cover",
        }}
      />
    </TouchableOpacity>
  );
}
