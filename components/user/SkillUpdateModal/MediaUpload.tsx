import React, { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { ImagePickerAsset } from "expo-image-picker";
import { useMediaPicker } from "@/hooks/useMediaPicker";
import { DeleteIcon, UploadIcon } from "@/constants/icons";

interface MediaUploadProps {
  onMediaUploadChange: (files: ImagePickerAsset[]) => void;
}
const MediaUpload = ({ onMediaUploadChange }: MediaUploadProps) => {
  return (
    <View>
      <Instructions />
      <VideoUpload onMediaUploadChange={onMediaUploadChange} />
    </View>
  );
};

const Instructions = () => (
  <>
    <Text className="text-black text-xl font-bold tracking-tight mb-4">
      Upload Videos or photos <Text className="font-normal">(optional)</Text>
    </Text>
    <Text className=" text-black text-base font-normal">
      Upload a video of your child skiing for the most accurate ski level
    </Text>
  </>
);

const VideoUpload = ({ onMediaUploadChange }: MediaUploadProps) => {
  const { pickMultipleMedia } = useMediaPicker();
  const [media, setIMedia] = useState<ImagePickerAsset[]>([]);

  const storeImage = async () => {
    const newImages = await pickMultipleMedia();

    if (newImages && newImages.length > 0) {
      setIMedia((prev) => [...prev, ...newImages]);
      onMediaUploadChange([...newImages, ...media]);
    }
  };
  const deleteMedia = (indexMedia: number) => {
    setIMedia((prev) => {
      const updatedMedia = prev.filter((_, index) => index !== indexMedia);
      onMediaUploadChange(updatedMedia);
      return updatedMedia;
    });
  };

  return (
    <View className={`bg-[#F5F5F5] p-4 rounded-xl mt-4`}>
      {media.length > 0 ? (
        <>
          <ScrollView
            contentContainerStyle={{
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            {media.map((file, index) => (
              <View key={index}>
                <View
                  className={`flex flex-row gap-4 justify-between items-center bg-[#F5F5F5] p-4 rounded-xl `}
                >
                  <View
                    className={`flex flex-row gap-4 justify-center items-center`}
                  >
                    <Image
                      source={{ uri: file.uri }}
                      width={128}
                      height={64}
                      className={"rounded-xl"}
                    />
                    <View
                      className={`gap-1 w-[40%] truncate max-w-xs overflow-hidden text-ellipsis whitespace-nowrap`}
                    >
                      <Text
                        numberOfLines={2}
                        className="font-medium block overflow-hidden text-ellipsis max-w-full"
                      >
                        {file.fileName}
                      </Text>
                      <Text className="text-[#c4c4c4] text-sm">
                        {`${((file.fileSize ?? 0) / (1024 * 1024)).toFixed(2)} MB`}
                      </Text>
                    </View>
                  </View>
                  <Pressable onPress={() => deleteMedia(index)}>
                    <DeleteIcon />
                  </Pressable>
                </View>
                {media.length - 1 === index ? (
                  <></>
                ) : (
                  <View
                    className={`bg-[#D9D9D9] w-[329px] h-[1px] mx-auto `}
                  ></View>
                )}
              </View>
            ))}
          </ScrollView>
        </>
      ) : (
        <Pressable
          onPress={storeImage}
          className={`flex justify-center items-center p-4`}
        >
          <UploadIcon />
          <Text className="mt-2 text-center">
            Upload a video or photo of your child skiing
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default MediaUpload;
