import React from "react";
import { Text, View } from "react-native";
import Avatar from "@/components/common/Avatar";

const ProfileInfo = ({
  info,
  isPaid = false,
}: {
  info: {
    avatarUrl: string;
    name: string;
    specialty: string;
  };
  isPaid?: boolean;
}) => {
  return (
    <View className="flex flex-row gap-4">
      <Avatar uri={info?.avatarUrl} size={48} />
      <View>
        <Text
          className={`text-xl font-roboto-700 font-bold tracking-tight ${!isPaid ? "text-black" : "text-black/40"}`}
        >
          {info.name}
        </Text>
        <Text
          className={`text-sm font-roboto-400 font-normal tracking-tight ${!isPaid ? "text-black" : "text-black/40"}`}
        >
          {info.specialty}
        </Text>
      </View>
    </View>
  );
};

export default ProfileInfo;
