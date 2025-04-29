import React from "react";
import { Pressable, Text, View } from "react-native";

interface SessionCardProps {
  title: string;
  description: string;
  onPress: () => void;
  icon: React.ReactNode;
}

const SessionCard: React.FC<SessionCardProps> = ({
  title,
  description,
  onPress,
  icon,
}) => {
  return (
    <View className="items-center rounded-xl bg-white p-4 w-[172px] h-[213px]">
      {/* Icon at the top */}
      <View className="mb-4">{icon}</View>

      {/* Title */}
      <Text className="mb-4 text-lg font-roboto-700 font-bold text-black">
        {title}
      </Text>

      {/* Description */}
      <Text className="mb-3 max-w-[140px] font-roboto-400 text-center text-[#979797]">
        {description}
      </Text>

      {/* Button */}
      <Pressable
        onPress={onPress}
        className="btn w-full"
        style={{ paddingHorizontal: 24, paddingVertical: 12 }}
      >
        <Text className="font-semibold text-white font-roboto-700">
          Book now
        </Text>
      </Pressable>
    </View>
  );
};

export default SessionCard;
