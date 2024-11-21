import React from "react";
import { ImageBackground, TouchableOpacity } from "react-native";
import ScreenHeader from "@/components/common/ScreenHeader";
import { PlusIcon } from "@/constants/icons";

interface GalleryHeaderProps {
  backgroundImage: string;
  onAddPress: () => void;
}

export const GalleryHeader: React.FC<GalleryHeaderProps> = ({
  backgroundImage,
  onAddPress,
}) => (
  <ImageBackground
    className="h-96"
    source={{ uri: backgroundImage }}
    resizeMode="cover"
  >
    <ScreenHeader href={"/user"} title={"Gallery"} />
    <TouchableOpacity
      onPress={onAddPress}
      className="absolute right-4 top-6 rounded-full bg-white p-2"
    >
      <PlusIcon />
    </TouchableOpacity>
  </ImageBackground>
);
