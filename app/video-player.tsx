import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { useRoute } from "@react-navigation/native";
import { ResizeMode, Video } from "expo-av";
import ScreenHeader from "@/components/common/ScreenHeader";

type RouteParams = {
  url: string;
};

const VideoPlayer = () => {
  const route = useRoute();
  const videoRef = useRef<Video>(null);
  const { url } = route.params as RouteParams;
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    videoRef.current.presentFullscreenPlayer();
  }, []);


  return (
    <View className="flex-1 bg-black">
      <View className="bg-white">
        <ScreenHeader href="/demo-videos" title="Video Player" />
      </View>

      <View className="flex-1 justify-center items-center">
        {isLoading && (
          <ActivityIndicator
            size="large"
            color="#0471AF"
            className="absolute z-10"
          />
        )}

        <Video
          ref={videoRef}
          source={{ uri: url }}
          style={{
            width: "100%",
            height: "100%",
          }}
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          shouldPlay
          onLoadStart={() => setIsLoading(true)}
          onLoad={() => setIsLoading(false)}
          onError={(error) => {
            console.error("Video loading error:", error);
            setIsLoading(false);
          }}
        />
      </View>
    </View>
  );
};

export default VideoPlayer;
