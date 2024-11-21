import React from "react";
import { View } from "react-native";
import HeaderSection from "@/components/home/ProfileProgress/parts/HeaderSection";
import ProgressSection from "@/components/home/ProfileProgress/parts/ProgressSection";
import { ProfileProgressProps } from "@/components/home/ProfileProgress/parts/types";

const ProfileProgress: React.FC<ProfileProgressProps> = ({
  name,
  pointsLeft,
  level,
  profileImage,
  progress,
  color,
}) => {
  return (
    <View className="mb-[120px] w-full self-end rounded-lg bg-transparent p-4">
      <HeaderSection name={name} profileImage={profileImage} color={color} />
      <ProgressSection
        progress={progress * 100}
        pointsLeft={pointsLeft}
        level={level}
      />
    </View>
  );
};

export default ProfileProgress;
