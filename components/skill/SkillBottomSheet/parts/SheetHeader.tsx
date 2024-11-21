import React from "react";
import { Text, View } from "react-native";

const SheetHeader = () => {
  return (
    <View className={`mb-9 flex flex-row items-center justify-between`}>
      <Text className="text-lg font-roboto-700 font-bold">Skills</Text>
      <Text className="text-lg font-roboto-700 font-bold">4/9</Text>
    </View>
  );
};

export default SheetHeader;
