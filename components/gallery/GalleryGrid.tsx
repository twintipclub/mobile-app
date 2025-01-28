import React from "react";
import { FlatList, ListRenderItem, useWindowDimensions } from "react-native";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { ImageItem } from "./types";

interface GalleryGridProps {
  images?: ImageItem[];
  onImagePress: (image: ImageURLs) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  images,
  onImagePress,
}) => {
  const { width } = useWindowDimensions();
  const imageWidth = (width - 28) / 3;

  const renderGalleryItem: ListRenderItem<ImageItem> = ({ item }) => (
    <GalleryImage
      uri={item.url.thumbnail}
      width={imageWidth}
      onPress={() => onImagePress(item.url)}
    />
  );

  return (
    <FlatList<ImageItem>
      className="flex-1"
      data={images}
      keyExtractor={(item) => `grid-image-${item.id}`}
      numColumns={3}
      renderItem={renderGalleryItem}
      contentContainerStyle={{ padding: 4 }}
    />
  );
};
