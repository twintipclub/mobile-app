import React from "react";
import { router } from "expo-router";
import { ImageBackground, ImageSourcePropType, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Avatar from "@/components/common/Avatar";
import TitleHeader from "../common/TitleHeader";
import BannerImage from "@/assets/images/stay-on-track.jpg";

type UserBannerProps = {
  title: string;
  avatar: ImageSourcePropType;
};

const UserBanner = ({ title, avatar }: UserBannerProps) => {
  const handleGoBack = () => {
    router.push("/profile");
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
            className="ps-4 pt-[55px]"
            onGoBack={handleGoBack}
          />
        </LinearGradient>
      </ImageBackground>
      <View className={`items-center`} style={{ marginTop: -64 }}>
        <Avatar
          source={avatar}
          size={128}
          style={{ borderColor: "white", borderWidth: 4 }}
        />
      </View>
    </View>
  );
};

export default UserBanner;
