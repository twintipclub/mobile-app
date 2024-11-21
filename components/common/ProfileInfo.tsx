import React from "react";
import { Text, View } from "react-native";
import Avatar from "@/components/common/Avatar";

const ProfileInfo = ({
  info,
}: {
  info: {
    avatarUrl: string;
    name: string;
    specialty: string;
  };
}) => {
  return (
    <View className="flex flex-row gap-4">
      <Avatar uri={info?.avatarUrl} size={48} />
      <View>
        <Text className="text-xl font-roboto-700 font-bold tracking-tight text-black">
          {info.name}
        </Text>
        <Text className="text-sm font-roboto-400 font-normal tracking-tight text-black">
          {info.specialty}
        </Text>
      </View>
    </View>
  );
};

export default ProfileInfo;
