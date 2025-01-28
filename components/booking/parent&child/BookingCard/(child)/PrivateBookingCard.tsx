import React from "react";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Avatar from "@/components/common/Avatar";
import { profileImage } from "@/constants/assets";
import {
  EmptyStarIcon,
  SkiingIcon,
  TranslateIcon,
  VerifiedIcon,
} from "@/constants/icons";

interface PrivateBookingCardProps {
  booking: Booking;
  isSelected: boolean;
}

export const PrivateBookingCard: React.FC<PrivateBookingCardProps> = ({
  booking,
}) => {
  const { title, instructorName, instructorLanguages } = booking;

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: "1" },
    });
  };

  const handleShowClassSummary = () => {
    router.push("/booking/class-summary");
  };

  return (
    <Pressable onPress={handleShowClassSummary}>
      <View className={`relative mb-4 rounded-3xl p-4 bg-white`}>
        {/* Badge */}
        <View
          className={`absolute right-4 top-4 rounded-full px-4 py-2 bg-[#a5d4ef]`}
        >
          <Text className={`font-medium font-roboto-500 text-black`}>
            Booked
          </Text>
        </View>

        {/* Instructor Info */}
        <Pressable onPress={handleShowProfile}>
          <View>
            <View className="flex flex-row gap-4">
              <Avatar uri={profileImage} size={48} />
              <View>
                <View
                  className={`flex flex-row justify-start items-center gap-2`}
                >
                  <Text
                    className={`text-xl font-roboto-700 font-bold tracking-tight text-black/40`}
                  >
                    {instructorName}
                  </Text>
                  <VerifiedIcon />
                </View>

                <View
                  className={` flex flex-row justify-start items-center gap-1`}
                >
                  <Text
                    className={`text-sm font-roboto-400 font-normal text-black/40`}
                  >
                    4.50
                  </Text>
                  <EmptyStarIcon width={16} height={16} />
                </View>
              </View>
            </View>
          </View>
        </Pressable>
        <View className={`mt-4 gap-2`}>
          <View className={` flex flex-row justify-start items-center gap-4`}>
            <TranslateIcon />
            <Text className={`font-medium text-black/40`}>
              {instructorLanguages.join(" | ")}
            </Text>
          </View>
          <View className={` flex flex-row justify-start items-center gap-4`}>
            <SkiingIcon />
            <Text className={`font-medium text-black/40`}>{title}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
