import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { StarIcon } from "@/constants/icons";

interface LevelItemProps {
  level: number;
  progress: number;
  onSwitchPress?: () => void;
  starColor?: string;
}

const LevelItem: React.FC<LevelItemProps> = ({
  level,
  progress,
  onSwitchPress,
  starColor = "#0471AF",
}) => {
  return (
    <View className={`flex-row items-center justify-between`}>
      {/* Left Section */}
      <View className="flex-row items-start gap-2">
        {/* Star Icon Container */}
        <View className="h-8 w-8">
          <StarIcon color={starColor} />
        </View>

        {/* Level Info */}
        <View className="flex gap-1">
          <Text className="text-[18px] font-roboto-700 font-bold">
            Level {level}
          </Text>
          <Text className="text-[16px] font-roboto-400">{`${progress}% Complete`}</Text>
        </View>
      </View>

      {/* Switch Button */}
      <TouchableOpacity onPress={onSwitchPress} activeOpacity={0.7}>
        <Text className="text-[16px] font-roboto-500 font-medium tracking-tight">
          Switch
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LevelItem;
