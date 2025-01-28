import React from "react";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { ImageProps } from "react-native";
import ScreenHeader from "@/components/common/ScreenHeader";

interface VideoItem {
  id: string;
  thumbnail: ImageProps;
  url: string;
}

const DemoVideos = () => {
  // Mock data - replace with actual video data
  const demoVideo: VideoItem = {
    id: "demo1",
    thumbnail: require("@/assets/images/stay-on-track.jpg"), // Replace with your actual image path
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  };

  const exerciseVideos: VideoItem[] = [
    {
      id: "ex1",
      thumbnail: require("@/assets/images/stay-on-track.jpg"), // Replace with your actual image paths
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      id: "ex2",
      thumbnail: require("@/assets/images/stay-on-track.jpg"),
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      id: "ex3",
      thumbnail: require("@/assets/images/stay-on-track.jpg"),
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      id: "ex4",
      thumbnail: require("@/assets/images/stay-on-track.jpg"),
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      id: "ex5",
      thumbnail: require("@/assets/images/stay-on-track.jpg"),
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      id: "ex6",
      thumbnail: require("@/assets/images/stay-on-track.jpg"),
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
  ];

  const handleVideoPress = (videoUrl: string) => {
    router.push({
      pathname: "/video-player",
      params: { url: videoUrl },
    });
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <ScreenHeader href="/user/skills" title="Demo Video" />

      <View className="px-4 py-2">
        <Pressable
          onPress={() => handleVideoPress(demoVideo.url)}
          className="mb-6"
        >
          <Image
            source={demoVideo.thumbnail}
            className="w-full h-56 rounded-lg"
            resizeMode="cover"
          />
        </Pressable>

        {/* Exercise Videos Section */}
        <Text className="text-black text-2xl font-roboto-700 tracking-tight mb-5">
          Exercise Video
        </Text>
        <View className="flex-row flex-wrap justify-between">
          {exerciseVideos.map((video) => (
            <Pressable
              key={video.id}
              onPress={() => handleVideoPress(video.url)}
              className="w-[48%] mb-4"
            >
              <Image
                source={video.thumbnail}
                className="w-full h-32 rounded-lg"
                resizeMode="cover"
              />
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default DemoVideos;
