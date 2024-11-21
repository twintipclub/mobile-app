import React from "react";
import { FlatList, ListRenderItem, useWindowDimensions } from "react-native";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { ImageItem } from "@/components/gallery/types";

interface GalleryGridProps {
  images: ImageItem[];
  onImagePress: (image: ImageItem) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  images,
  onImagePress,
}) => {
  const { width } = useWindowDimensions();
  const imageWidth = (width - 28) / 3;

  const renderGalleryItem: ListRenderItem<ImageItem> = ({ item }) => (
    <GalleryImage
      uri={item}
      width={imageWidth}
      onPress={() => onImagePress(item)}
    />
  );

  return (
    <FlatList<ImageItem>
      className="flex-1"
      data={images}
      keyExtractor={(_, index) => index.toString()}
      numColumns={3}
      renderItem={renderGalleryItem}
      contentContainerStyle={{ padding: 4 }}
    />
  );
};
