import React from "react";
import { Link, LinkProps } from "expo-router";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { ChevronLeftIcon } from "@/constants/icons";

const ScreenHeader = ({
  href,
  title,
  className,
}: {
  href: LinkProps["href"];
  title: string;
  className?: string;
}) => {
  return (
    <View className={cn(`flex items-start justify-start gap-4 p-4`, className)}>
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
