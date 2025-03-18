import React from "react";
import { router } from "expo-router";
import { Image, TouchableOpacity, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";

interface GalleryProps {
  uri: string;
  width: number;
  onPress: () => void;
}
export const GalleryMedia: React.FC<GalleryProps> = ({
  uri,
  width,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress}
    className="m-1 relative"
    activeOpacity={0.7}
  >
    <Image
      source={{ uri }}
      style={{ width, height: width }}
      className="rounded-lg"
    />
    {uri.endsWith(".mb4") ||
    uri.endsWith(".mov") ||
    uri.endsWith(".mp3") ||
    uri.endsWith(".mv4") ? (
      <View className="absolute inset-0 justify-center items-center bg-black/30 rounded-lg">
        <AntDesign
          onPress={() =>
            router.push({
              pathname: "/video-player",
              params: { url: uri },
            })
          }
          name="caretright"
          size={34}
          color="black"
          className="bg-white rounded-full p-2"
        />
      </View>
    ) : null}
  </TouchableOpacity>
);
