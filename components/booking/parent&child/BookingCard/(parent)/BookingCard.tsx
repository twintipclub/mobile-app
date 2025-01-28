import React from "react";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Booking } from "@/components/booking/parent&child/booking-types";
import ProfileInfo from "@/components/common/ProfileInfo";
import { useBooking } from "@/store/booking-context";
import { profileImage } from "@/constants/assets";
import { CheckMarkIcon } from "@/constants/icons";

interface BookingCardProps {
  booking: Booking;
  isSelected: boolean;
  selectedTiming: "Full Day" | "Morning" | "Afternoon" | null;
  onSelectTiming: (
    timing: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => void;
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  isSelected,
  selectedTiming,
  onSelectTiming,
}) => {
  const { removeSession, paidSessions, hasFullDayOverlap, isModifying } =
    useBooking();

  const { title, timing, price, instructorName, instructorLanguages } = booking;
  const timingOptions = [
    { label: "Full Day", price: price },
    { label: "Morning", price: price * 0.5 },
    { label: "Afternoon", price: price * 0.5 },
  ];

  const isPaid = paidSessions?.some(
    (session) => session.bookingId === booking.id,
  );

  const isOverlapping = selectedTiming === "Full Day" && hasFullDayOverlap();

  const handleTimingPress = (
    option: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => {
    if (selectedTiming === option) {
      removeSession(booking.id);
    } else {
      onSelectTiming(option, price);
    }
  };

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: "1" },
    });
  };

  const getBadgeText = () => {
    if (isPaid && isModifying) return "Current";
    if (isPaid) return "Booked";
    if (isOverlapping) return "Overlap";
    return "Added";
  };

  return (
    <View
      className={`relative mb-4 rounded-3xl p-4 ${
        isOverlapping
          ? "bg-[#f2dd6d]"
          : isSelected && !isPaid
            ? "bg-[#a5d4ef]"
            : "bg-white"
      } `}
    >
      {/* Badge */}
      {(isSelected || isOverlapping || isPaid) && (
        <View
          className={`absolute right-4 top-4 rounded-full px-4 py-2 ${
            isPaid ? "bg-[#a5d4ef]" : isOverlapping ? "bg-white" : "bg-white"
          }`}
        >
          <Text className={`font-medium font-roboto-500 "text-black"`}>
            {getBadgeText()}
          </Text>
        </View>
      )}

      {/* Title and Timing */}
      <View className="space-y-1">
        <Text
          className={`text-2xl font-roboto-700 font-bold ${
            !isPaid ? "text-black" : "text-black/40"
          }`}
        >
          {title}
        </Text>
        <Text
          className={`text-base font-roboto-400 ${
            !isPaid ? "text-black" : "text-black/40"
          }`}
        >
          {timing} - Level 5
        </Text>
      </View>

      {/* Instructor Info */}
      <Pressable onPress={handleShowProfile} className="mt-4">
        <ProfileInfo
          info={{
            name: instructorName,
            avatarUrl: profileImage,
            specialty: instructorLanguages.join(" and "),
          }}
          isPaid={isPaid}
        />
      </Pressable>

      {/* Divider */}
      {(!isPaid || (isPaid && isModifying)) && (
        <View className="my-6 h-[1px] bg-gray-200" />
      )}

      {/* Timing Options */}
      {(!isPaid || (isPaid && isModifying)) && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            flexDirection: "row",
            gap: 12,
          }}
        >
          {timingOptions.map((option) => (
            <TouchableOpacity
              key={option.label}
              onPress={() =>
                handleTimingPress(
                  option.label as "Full Day" | "Morning" | "Afternoon",
                  option.price as number,
                )
              }
              className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                selectedTiming === option.label ? "bg-[#0471af]" : "bg-gray-100"
              }`}
            >
              {selectedTiming === option.label && <CheckMarkIcon />}
              <Text
                className={`text-center text-base font-roboto-500 font-medium ${
                  selectedTiming === option.label ? "text-white" : "text-black"
                }`}
              >
                {option.label} | ${option.price.toFixed(2)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};
