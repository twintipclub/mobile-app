import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";

interface HomeSectionProps {
  title: string;
  subtitle: string;
  className?: string;
  children: React.ReactNode;
}

const HomeSection: React.FC<HomeSectionProps> = ({
  title,
  subtitle,
  className,
  children,
}) => {
  return (
    <View className={cn(`p-4`, className)}>
      <Text
        className={`mb-1 text-2xl font-roboto-700 font-bold tracking-tight text-black`}
      >
        {title}
      </Text>
      <Text
        className={`text-base font-roboto-400 font-normal tracking-tight text-[#979797]`}
      >
        {subtitle}
      </Text>
      <View className={`mt-5`}>{children}</View>
    </View>
  );
};

export default HomeSection;
