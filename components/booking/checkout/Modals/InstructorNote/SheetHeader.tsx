import React from "react";
import { Pressable, Text, View } from "react-native";
import { CloseIcon, DeleteIcon } from "@/constants/icons";

const SheetHeader = ({ onClose }: { onClose: () => void }) => {
  return (
    <>
      <View className={`flex flex-row items-center justify-between p-4 pt-0`}>
        <Pressable onPress={onClose}>
          <DeleteIcon />
        </Pressable>
        <View className={`flex-1`}>
          <Text
            className={`text-center text-lg font-roboto-700 font-bold text-black`}
          >
            Instructor Note
          </Text>
        </View>
        <Pressable onPress={onClose}>
          <CloseIcon />
        </Pressable>
      </View>
      <View className="h-px bg-[#c4c4c4]" />
    </>
  );
};

export default SheetHeader;
