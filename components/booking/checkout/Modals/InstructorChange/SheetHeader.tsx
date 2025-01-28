import React from "react";
import { Pressable, View } from "react-native";
import { CloseIcon } from "@/constants/icons";

const SheetHeader = ({ onClose }: { onClose: () => void }) => {
  return (
    <>
      <View className={`flex flex-row items-center justify-between p-4 pt-0`}>
        <View className={`flex-1`} />
        <Pressable onPress={onClose}>
          <CloseIcon />
        </Pressable>
      </View>
    </>
  );
};

export default SheetHeader;
