import React from "react";
import { Pressable, Text, View } from "react-native";
import { WhatsappIcon } from "@/constants/icons";

const BookingHeader = () => {
  return (
    <View
      className={`flex flex-row items-center justify-between gap-9 bg-white p-4`}
    >
      <View className={`flex flex-1 flex-row items-center justify-between`}>
        <WhatsappIcon />
        <Text className="text-center text-base font-roboto-700 font-bold">
          October 2024
        </Text>
      </View>
      <Pressable className={`btn px-4 py-2`}>
        <Text className="text-center font-roboto-500 font-medium text-white">
          Season Pass
        </Text>
      </Pressable>
    </View>
  );
};

export default BookingHeader;
