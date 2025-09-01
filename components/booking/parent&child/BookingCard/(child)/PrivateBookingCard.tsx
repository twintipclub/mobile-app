import React from "react";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Avatar from "@/components/common/Avatar";
import { profileImage } from "@/constants/assets";
import {
  EmptyStarIcon,
  PaymentsBlackIcon,
  SocialLeaderboardBlackIcon,
  TranslateBlackIcon,
  VerifiedIcon,
} from "@/constants/icons";

interface PrivateBookingCardProps {
  booking: Booking;
  isSelected: boolean;
}

export const PrivateBookingCard: React.FC<PrivateBookingCardProps> = ({
  booking,
}) => {
  const {
    instructorName,
    instructorLanguages,
    price,
    numberOfSpots,
    level,
    instructorAVGRate,
    schedule,
    id,
  } = booking;

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: "1", isTeacher: "true" },
    });
  };

  const handleShowClassSummary = () => {
    router.push({
      pathname: "/class-summary",
      params: { scheduleId: schedule.id },
    });
  };

  return (
    <Pressable onPress={handleShowClassSummary}>
      <View className={`relative mb-4 rounded-3xl p-4 bg-white`}>
        {/* Badge */}
        <Pressable
          onPress={handleShowClassSummary}
          className={`absolute right-4 top-4 rounded-full px-4 py-2 bg-[#a5d4ef] z-[10]`}
        >
          <Pressable onPress={handleShowClassSummary}>
            <Text className={`font-medium font-roboto-500 text-black`}>
              Booked
            </Text>
          </Pressable>
        </Pressable>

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
                    {instructorAVGRate}
                  </Text>
                  <EmptyStarIcon width={16} height={16} />
                </View>
              </View>
            </View>
          </View>
        </Pressable>
        <View className={`mt-4 gap-2 opacity-40`}>
          <View className={` flex flex-row justify-start items-center gap-4`}>
            <TranslateBlackIcon />
            <Text className={`font-medium `}>
              {instructorLanguages?.join(" | ")}
            </Text>
          </View>
          <View className={` flex flex-row justify-start items-center gap-4`}>
            <SocialLeaderboardBlackIcon />
            <Text className={`font-medium `}>Certified Instructor</Text>
          </View>
          <View className={` flex flex-row justify-start items-center gap-4`}>
            <PaymentsBlackIcon />
            <Text className={`font-medium `}>${price} / Day</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
