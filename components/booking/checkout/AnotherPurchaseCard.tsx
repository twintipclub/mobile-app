import React from "react";
import { Pressable, Text, View } from "react-native";

interface SessionCardProps {
  title: string;
  price: number;
  onPress: () => void;
  icon: React.ReactNode;
}

const AnotherPurchaseCard: React.FC<SessionCardProps> = ({
  title,
  price,
  onPress,
  icon,
}) => {
  return (
    <View className="flex-1 items-center rounded-xl bg-[#F5F5F5] p-4 w-[172px]">
      <View className="mb-4">{icon}</View>
      <Text className="mb-4 text-center text-lg font-roboto-700 font-bold tracking-wide text-black">
        {title}
      </Text>
      <Text className="mb-3 max-w-[140px] font-roboto-400 text-center text-[#979797]">
        ${price}
      </Text>
      <Pressable
        onPress={onPress}
        className="btn w-full"
        style={{ paddingHorizontal: 24, paddingVertical: 12 }}
      >
        <Text className="font-semibold text-white font-roboto-700">Add</Text>
      </Pressable>
    </View>
  );
};

export default AnotherPurchaseCard;
