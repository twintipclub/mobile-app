import React from "react";
import { Pressable, View } from "react-native";
import { CloseIcon } from "@/constants/icons";

const SheetHeader = ({ onClose }: { onClose: () => void }) => {
  return (
    <View className={`flex w-full flex-row items-center justify-end p-0 pt-4`}>
      <Pressable onPress={onClose}>
        <CloseIcon />
      </Pressable>
    </View>
  );
};

export default SheetHeader;
