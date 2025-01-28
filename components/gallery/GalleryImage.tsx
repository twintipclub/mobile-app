import React from "react";
import { Image, TouchableOpacity } from "react-native";

interface GalleryImageProps {
  uri: string;
  width: number;
  onPress: () => void;
}

export const GalleryImage: React.FC<GalleryImageProps> = ({
  uri,
  width,
  onPress,
}) => (
  <TouchableOpacity onPress={onPress} className="m-1" activeOpacity={0.7}>
    <Image
      width={width}
      height={width}
      source={{ uri }}
      className="rounded-lg"
    />
  </TouchableOpacity>
);
