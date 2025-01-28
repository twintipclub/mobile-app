import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { StarIcon, StarOutlineIcon } from "@/constants/icons";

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
    <View className={`flex-row items-center justify-between p-4`}>
      {/* Left Section */}
      <View className="flex-row items-start gap-2">
        {/* Star Icon Container */}
        <View className="size-5 relative flex justify-center items-center">
          <StarOutlineIcon className="size-5" stroke={starColor} />

          <View
            style={{
              position: "absolute",
              top: -2,
              left: -1,
              width: `${progress}%`,
              overflow: "hidden",
              height: 20,
            }}
          >
            <StarIcon fill={starColor} className="size-5" />
          </View>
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
