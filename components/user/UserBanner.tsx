import React, { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import {
  ImageBackground,
  ImageSourcePropType,
  Pressable,
  View,
} from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { useQueryClient } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";
import Toast from "react-native-root-toast";
import Avatar from "@/components/common/Avatar";
import TitleHeader from "../common/TitleHeader";
import { uploadMyAvatar } from "@/services/profile/uploadMyAvatar";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useMediaPicker } from "@/hooks/useMediaPicker";
import { useUser } from "@/store/user-context";
import { PlusIcon } from "@/constants/icons";
import BannerImage from "@/assets/images/stay-on-track.jpg";

type UserBannerProps = {
  title: string;
  avatar: ImageSourcePropType;
};

const UserBanner = ({ title, avatar }: UserBannerProps) => {
  console.log(
    "UserBanner rendered with avataravataravataravataravataravatar:",
    avatar,
  );
  // console.log("UserBanner rendered with title:", title);

  const handleGoBack = () => {
    router.back();
  };
  const handleAddPress = () => {
    console.log("Add button pressed");
  };

  const queryClient = useQueryClient();
  const { id, isTeacher, childAvatar } = useLocalSearchParams<{
    id: string;
    isTeacher: string;
    childAvatar: string;
  }>();
  const { pickMultipleMedia } = useMediaPicker();
  console.log("idddddddddddddddddddbbbb", id);
  console.log("isTeacher", isTeacher);
  const { user } = useUser();
  console.log("user avatatr", user?.avatar);

  const { mutate } = useApiMutation({
    mutationKey: ["upload-my-avatar"],
    mutationFn: uploadMyAvatar,
  });

  const [currentImage, setCurrentImage] = useState<
    string | ImageSourcePropType
  >(childAvatar !== "" ? avatar : "");
  // console.log("currentImagecurrentImage", currentImage);
  // console.log(
  //   "user?.avatar?.attributes?.avataruser?.avatar?.attributes?.avatar",
  //   user?.avatar?.attributes?.avatar,
  // );

  const handleAddImage = async (): Promise<void> => {
    const newImage = await pickMultipleMedia();
    if (!newImage) return console.error("Failed to pick an image");

    if (newImage.length > 0) {
      try {
        mutate(
          { file: newImage[0] },
          {
            onSuccess: (data) => {
              queryClient.invalidateQueries({ queryKey: ["get-me"] });
              console.log("Image uploaded successfully", data);
              setCurrentImage(data.data.attributes.avatar);
              Toast.show("Avatar uploaded successfully.", {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "green",
                textColor: "white",
              });
            },
            onError: (error) => {
              console.error(
                "Error adding image on gallery page react :",
                error.message,
              );
              Toast.show(
                "Something went wrong while upload my avatar. Please try again later.",
                {
                  duration: Toast.durations.LONG,
                  position: Toast.positions.BOTTOM,
                  backgroundColor: "red",
                  textColor: "white",
                },
              );
            },
          },
        );
      } catch (error) {
        console.error(" :", (error as Error).message);
        alert((error as Error).message);
      }
    }
  };

  return (
    <View>
      <ImageBackground className={`flex-1`} source={BannerImage}>
        <LinearGradient
          colors={["transparent", "#1c1a21"]}
          start={[0, 0]}
          end={[0, 1.7]}
          className="flex-1 justify-between rounded-xl"
          style={{ minHeight: 390 }}
        >
          <TitleHeader
            title={title}
            className="ps-4 pt-[24px]"
            onGoBack={handleGoBack}
          />
        </LinearGradient>
      </ImageBackground>
      <View className={`items-center relative`} style={{ marginTop: -64 }}>
        {(user?.role === "user" ||
          user?.role === "coach" ||
          user?.role === "athlete") &&
        isTeacher !== "true" ? (
          <Pressable
            onPress={handleAddImage}
            className="absolute right-[120px] z-50  rounded-full bg-white p-2"
          >
            <PlusIcon />
          </Pressable>
        ) : null}
        {currentImage !== "" || childAvatar !== "" ? (
          <Avatar
            uri={childAvatar ? childAvatar : currentImage}
            size={128}
            style={{ borderColor: "white", borderWidth: 4 }}
          />
        ) : (
          <Avatar
            source={getAvatarImage({
              avatar: currentImage as string,
              thumb: currentImage as string,
            })}
            size={128}
            style={{ borderColor: "white", borderWidth: 4 }}
          />
        )}
      </View>
    </View>
  );
};

export default UserBanner;
