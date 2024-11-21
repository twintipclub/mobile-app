import React from "react";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import UserBanner from "@/components/user/UserBanner";
import UserInfo from "@/components/user/UserInfo";
import UserStats from "@/components/user/UserStats";

const User = () => {
  const { isMe } = useLocalSearchParams<{ isMe: string }>();

  return (
    <ScrollView>
      <View className="gap-8 pb-[93px]">
        <UserBanner />
        <UserStats />
        <UserInfo isMe={isMe === "true"} />
      </View>
    </ScrollView>
  );
};

export default User;
