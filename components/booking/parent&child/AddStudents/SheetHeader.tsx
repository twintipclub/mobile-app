import React from "react";
import { Pressable, Text, View } from "react-native";
import { CloseIcon } from "@/constants/icons";

const SheetHeader = ({ onClose }: { onClose: () => void }) => {
  return (
    <>
      <View className="flex relative flex-row items-center justify-center py-4 pt-0">
        <View>
          <Text className="text-center text-lg font-roboto-700 font-bold text-black">
            Students
          </Text>
        </View>
        <Pressable className={`absolute right-0 top-0`} onPress={onClose}>
          <CloseIcon />
        </Pressable>
      </View>
      <View className="h-px bg-[#c4c4c4]" />
    </>
  );
};

export default SheetHeader;
