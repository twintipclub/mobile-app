import React, { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { useImagePicker } from "@/hooks/useImagePicker";
import { DeleteIcon, UploadIcon } from "@/constants/icons";

const MediaUpload = () => {
  return (
    <View>
      <Instructions />
      <VideoUpload />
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

const VideoUpload = () => {
  const [image, setImage] = useState<string>("");
  const { pickImage } = useImagePicker();

  const storeImage = async () => {
    const newImage = await pickImage();
    if (newImage) {
      setImage(newImage);
      console.log(newImage);
    }
  };

  return (
    <View className={`bg-[#F5F5F5] p-4 rounded-xl mt-4`}>
      {image ? (
        <View className="flex flex-row justify-between items-center">
          <View className={`flex flex-row gap-4 justify-center items-center`}>
            <Image
              source={{ uri: image }}
              width={128}
              height={64}
              className={"rounded-xl"}
            />

            <View className={`gap-1`}>
              <Text className="font-medium ">Ski_john.mp4</Text>
              <Text className="text-[#c4c4c4] text-sm">40MB</Text>
            </View>
          </View>

          <Pressable onPress={() => setImage("")}>
            <DeleteIcon />
          </Pressable>
        </View>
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
