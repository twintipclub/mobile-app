import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import Avatar from "@/components/common/Avatar";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";

type ProfileInfoProps = {
  info: {
    avatarUrl?: string;
    name: string;
    specialty?: string;
  };
  isPaid?: boolean;
  className?: string;
};

const ProfileInfo = ({ info, isPaid = false, className }: ProfileInfoProps) => {
  return (
    <View className={cn("flex flex-row items-center gap-4", className)}>
      <Avatar
        uri={info?.avatarUrl}
        source={info?.avatarUrl ? undefined : AvatarPlaceholder}
        size={48}
      />
      <View>
        <Text
          className={`text-base font-roboto-700 font-bold tracking-tight ${!isPaid ? "text-black" : "text-black/40"}`}
        >
          {info.name}
        </Text>
        {info?.specialty ? (
          <Text
            className={`text-sm font-roboto-400 font-normal tracking-tight ${!isPaid ? "text-black" : "text-black/40"}`}
          >
            {info.specialty}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

export default ProfileInfo;
