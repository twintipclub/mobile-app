import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Button, IconButton } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import * as VideoThumbnails from "expo-video-thumbnails";
import { useFormikContext } from "formik";
import { DeleteIcon, UploadIcon } from "@/constants/icons";

const defaultVideoSizeLimit = 10000000; // 10MB
const BYTE_PER_MB = 1000000;

interface Props {
  name: string;
  instructions?: string;
  videoSizeLimit?: number;
  onChangeVideo?: (video: ImagePicker.ImagePickerSuccessResult) => void;
}

interface Video {
  name?: string | null | undefined;
  size?: number | undefined;
  uri?: string;
}

export default function VideoPicker<FormValues>({
  name,
  instructions,
  videoSizeLimit = defaultVideoSizeLimit,
  onChangeVideo,
}: Props) {
  const { handleChange } = useFormikContext<FormValues>();
  const [thumbnailUri, setThumbnailUri] = useState("");
  const [videoData, setVideoData] = useState<Video>({});

  const pickVideo = async () => {
    // Request permission to access the media library
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access media is required!");
      return;
    }

    // Launch the media picker to select a video
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "videos",
      allowsMultipleSelection: false,
    });

    if (!result.canceled) {
      const preparedVideo = {
        name: result.assets[0].fileName,
        size: result.assets[0].fileSize,
        uri: result.assets[0].uri,
      };
      if (preparedVideo?.size && preparedVideo?.size > videoSizeLimit)
        // 10MB
        return alert(
          `Video size should be less than ${videoSizeLimit / BYTE_PER_MB}MB`,
        );

      console.log("Video URI:", preparedVideo.uri);
      console.log("Thumbnail URI:", thumbnailUri);
      console.log("Video Data:", videoData);

      generateThumbnail(preparedVideo.uri);
      setVideoData(preparedVideo);
      handleChange(name)(preparedVideo.uri);

      if (onChangeVideo) {
        onChangeVideo(result);
      }
    }
  };

  const generateThumbnail = async (uri: string) => {
    try {
      const { uri: thumbnail } = await VideoThumbnails.getThumbnailAsync(uri, {
        time: 1500, // 1.5 seconds into the video
      });
      setThumbnailUri(thumbnail);
    } catch (e) {
      console.warn(e);
    }
  };

  const reset = () => {
    setVideoData({});
    setThumbnailUri("");
    handleChange(name)("");
  };

  return !videoData.uri ? (
    <Pressable
      className="items-center justify-center gap-2 rounded-xl border border-primary-500 p-8"
      onPress={pickVideo}
    >
      <UploadIcon />

      <Text className="text-center text-base font-roboto-400 leading-[18.75px]">
        {instructions || "Upload a Video of your child skiing"}
      </Text>
    </Pressable>
  ) : (
    <View className="flex-row items-center justify-between">
      <View className="flex-row gap-4">
        <Image
          source={{ uri: thumbnailUri }}
          className="h-16 w-32 rounded-xl"
        />

        <View className="gap-1">
          <Text className="text-base font-roboto-500 font-medium leading-[18.75px]">
            {videoData?.name}
          </Text>
          <Text className="text-sm font-roboto-400 text-[#C4C4C4]">
            {(videoData?.size ?? 0) / BYTE_PER_MB} MB
          </Text>
        </View>
      </View>

      <IconButton icon={() => <DeleteIcon />} onPress={reset} />
    </View>
  );
}
