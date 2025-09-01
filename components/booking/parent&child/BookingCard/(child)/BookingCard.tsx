import React from "react";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Booking } from "@/components/booking/parent&child/booking-types";
import ProfileInfo from "@/components/common/ProfileInfo";
import { profileImage } from "@/constants/assets";

interface BookingCardProps {
  booking: Booking;
  isSelected: boolean;
}

export const BookingCard: React.FC<BookingCardProps> = ({ booking }) => {
  const {
    id,
    title,
    timing,
    instructorName,
    instructorLanguages,
    instructorImage,
    numberOfSpots,
    level,
    schedule,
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
        <Pressable
          onPress={handleShowClassSummary}
          className={`absolute right-4 top-4 rounded-full px-4 py-2 bg-[#a5d4ef]`}
        >
          <Text className={`font-medium font-roboto-500 text-black`}>
            Booked
          </Text>
        </Pressable>

        {/* Title and Timing */}
        <View className="space-y-1">
          <Text className={`text-2xl font-roboto-700 font-bold text-black/40`}>
            {title}
          </Text>
          <Text className={`text-base font-roboto-400 text-black/40`}>
            {timing} - {level}
          </Text>
        </View>

        {/* Instructor Info */}
        {instructorName && instructorLanguages ? (
          <Pressable onPress={handleShowProfile}>
            <ProfileInfo
              info={{
                name: instructorName || "",
                avatarUrl: instructorImage,
                specialty: instructorLanguages.join(" and "),
              }}
              isPaid={schedule ? true : false}
              className="mt-4"
            />
          </Pressable>
        ) : (
          <ProfileInfo
            info={{
              name: "Instructor to be assigned soon",
            }}
            isPaid={schedule ? true : false}
            className="mt-4"
          />
        )}
      </View>
    </Pressable>
  );
};
