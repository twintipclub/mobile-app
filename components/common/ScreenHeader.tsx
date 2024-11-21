import React from "react";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { ChevronLeftIcon } from "@/constants/icons";

const ScreenHeader = ({ href, title }: { href: string; title: string }) => {
  return (
    <View className={`flex flex-row items-center justify-start gap-4 p-4`}>
      <Link href={href}>
        <ChevronLeftIcon />
      </Link>
      <Text className={`text-[32px] font-roboto-700 font-bold text-black`}>
        {title}
      </Text>
    </View>
  );
};

export default ScreenHeader;
