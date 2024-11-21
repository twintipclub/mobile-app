import React from "react";
import { Image, TouchableOpacity } from "react-native";
import { ImageItem } from "@/components/gallery/types";

interface GalleryImageProps {
  uri: ImageItem;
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
