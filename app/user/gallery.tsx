import React, { useState } from "react";
import { View } from "react-native";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHeader } from "@/components/gallery/GalleryHeader";
import { GalleryProps, ImageItem } from "@/components/gallery/types";
import { useImagePicker } from "@/hooks/useImagePicker";
import { homeBanner, profileImage } from "@/constants/assets";

const Gallery: React.FC<GalleryProps> = ({
  initialImages = Array(12).fill(profileImage),
  onImageSelect,
}) => {
  const [currentBackground, setCurrentBackground] =
    useState<ImageItem>(homeBanner);
  const [galleryImages, setGalleryImages] =
    useState<ImageItem[]>(initialImages);
  const { pickImage } = useImagePicker();

  const handleAddImage = async (): Promise<void> => {
    const newImage = await pickImage();
    if (newImage) {
      setGalleryImages((prev) => [newImage, ...prev]);
    }
  };

  const handleImagePress = (selectedImage: ImageItem): void => {
    setCurrentBackground(selectedImage);
    onImageSelect?.(selectedImage);
  };

  return (
    <View className="flex-1">
      <GalleryHeader
        backgroundImage={currentBackground}
        onAddPress={handleAddImage}
      />
      <GalleryGrid images={galleryImages} onImagePress={handleImagePress} />
    </View>
  );
};

export default Gallery;
