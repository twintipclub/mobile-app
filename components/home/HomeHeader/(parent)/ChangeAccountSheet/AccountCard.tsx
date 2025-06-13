import React from "react";
import { Text, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import Avatar from "@/components/common/Avatar";

interface AccountCardProps {
  profileImage?: AvatarURLs | null;
  name: string;
  level: string;
}

const AccountCard: React.FC<AccountCardProps> = ({
  profileImage,
  name,
  level,
}) => {
  return (
    <View className={`flex flex-row gap-2`}>
      <Avatar source={getAvatarImage(profileImage)} size={50} />
      <View>
        <Text className={`text-base font-roboto-700 font-bold text-black`}>
          {name}
        </Text>
        <Text className={`text-sm font-roboto-500 font-medium text-black`}>
          Level {level}
        </Text>
      </View>
    </View>
  );
};

export default AccountCard;
