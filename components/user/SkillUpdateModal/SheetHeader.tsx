import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { ArrowDownIcon } from "@/constants/icons";

const SheetHeader = () => {
  const [currentLevel, setCurrentLevel] = useState(5);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // Generate levels from 1 to 9
  const levels = Array.from({ length: 9 }, (_, i) => i + 1);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const selectLevel = (level: number) => {
    setCurrentLevel(level);
    setIsDropdownVisible(false);
  };

  return (
    <View className="relative mb-8 z-10">
      <View className="flex flex-row items-center justify-between">
        <Text className="text-lg font-roboto-700">Skills Update</Text>
        <Pressable onPress={toggleDropdown}>
          <View className="flex flex-row items-center justify-start gap-1">
            <Text className="text-lg font-roboto-700">
              Level {currentLevel}
            </Text>
            <ArrowDownIcon color="#000" />
          </View>
        </Pressable>
      </View>

      {isDropdownVisible && (
        <View className="absolute top-full right-0 mt-2 w-24 bg-white border border-gray-200 rounded-lg shadow-md">
          {levels.map((level) => (
            <Pressable
              key={level}
              onPress={() => selectLevel(level)}
              className="p-2 border-b border-gray-100 last:border-b-0"
            >
              <Text className="text-center text-lg font-roboto-500">
                Level {level}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

export default SheetHeader;
