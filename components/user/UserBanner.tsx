import React from "react";
import { router } from "expo-router";
import { ImageBackground, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Avatar from "@/components/common/Avatar";
import TitleHeader from "../common/TitleHeader";
import { homeBanner } from "@/constants/assets";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

const UserBanner = () => {
  const handleGoBack = () => {
    router.push("/profile");
  };

  return (
    <View>
      <ImageBackground className={`flex-1`} source={{ uri: homeBanner }}>
        <LinearGradient
          colors={["transparent", "#1c1a21"]}
          start={[0, 0]}
          end={[0, 1.7]}
          className="flex-1 justify-between rounded-xl"
          style={{ minHeight: 390 }}
        >
          <TitleHeader
            title="John Doe"
            className="ps-4 pt-[55px]"
            onGoBack={handleGoBack}
          />
        </LinearGradient>
      </ImageBackground>
      <View className={`items-center`} style={{ marginTop: -64 }}>
        <Avatar
          source={DummyProfileImage}
          size={128}
          style={{ borderColor: "white", borderWidth: 4 }}
        />
      </View>
    </View>
  );
};

export default UserBanner;
