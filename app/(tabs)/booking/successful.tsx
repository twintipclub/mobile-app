import React from "react";
import { Link, router, useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { ConfirmIcon } from "@/constants/icons";

const Successful = () => {
  const { message = "Booking Successful", closePath = "/home" } =
    useLocalSearchParams<{
      message: string;
      closePath: string;
    }>();

  return (
    <View className="flex-1 bg-white px-6">
      {/* Close button container */}
      <Pressable
        onPress={() => router.push({ pathname: closePath })}
        className="items-end pt-4"
      >
        <Text className="text-2xl">×</Text>
      </Pressable>

      {/* Content container */}
      <View className="flex-1 items-center justify-center space-y-4">
        {/* Icon container */}
        <View className="mb-4">
          <ConfirmIcon />
        </View>

        {/* Success message */}
        <Text className="text-center text-black text-[32px] font-bold font-['Roboto']">
          {message}
        </Text>
      </View>

      {/* Button container - positioned at bottom */}
      <View className="pb-8">
        <Link href="/(tabs)/home" className="rounded-full bg-[#0471af] py-4">
          <Text className="text-center text-white font-medium">
            Go to home page
          </Text>
        </Link>
      </View>
    </View>
  );
};

export default Successful;
