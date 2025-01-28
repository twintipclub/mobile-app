import React, { useState } from "react";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Avatar from "@/components/common/Avatar";
import { useBooking } from "@/store/booking-context";
import { profileImage } from "@/constants/assets";
import {
  BlackVerifiedIcon,
  CheckMarkIcon,
  EmptyStarIcon,
  HeartIcon,
  SkiingIcon,
  TranslateIcon,
  VerifiedIcon,
} from "@/constants/icons";

interface PrivateBookingCardProps {
  booking: Booking;
  isSelected: boolean;
  selectedTiming: "Full Day" | "Morning" | "Afternoon" | null;
  onSelectTiming: (
    timing: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => void;
}

export const PrivateBookingCard: React.FC<PrivateBookingCardProps> = ({
  booking,
  isSelected,
  selectedTiming,
  onSelectTiming,
}) => {
  const { removeSession, paidSessions, hasFullDayOverlap, isModifying } =
    useBooking();
  const [isFavorite, setIsFavorite] = useState(false);
  const { title, price, instructorName, instructorLanguages } = booking;
  const timingOptions = [
    { label: "Full Day", price: price },
    { label: "Morning", price: price * 0.5 },
    { label: "Afternoon", price: price * 0.5 },
  ];
  const meetupPoints = ["Refuge", "Mzaar", "Junction"];
  const [selectedMeetupPoint, setSelectedMeetupPoint] = useState<string | null>(
    null,
  );

  const isPaid = paidSessions?.some(
    (session) => session.bookingId === booking.id,
  );

  const isOverlapping = selectedTiming === "Full Day" && hasFullDayOverlap();

  const getBadgeText = () => {
    if (isModifying) return "Current";
    if (isPaid) return "Booked";
    if (isOverlapping) return "Overlap";
    return "Added";
  };

  const handleTimingPress = (
    option: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => {
    if (selectedTiming === option) {
      removeSession(booking.id);
    } else {
      onSelectTiming(option, price);

      // If no meetup point is selected, automatically select the first point
      if (!selectedMeetupPoint) {
        handleMeetupPointSelect(meetupPoints[0]);
      }
    }
  };

  const handleMeetupPointSelect = (point: string) => {
    setSelectedMeetupPoint(point);
  };

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: "1" },
    });
  };

  const handleFavoritePress = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <View
      className={`relative mb-4 rounded-3xl p-4 ${
        isOverlapping
          ? "bg-[#f2dd6d]"
          : isSelected && !isPaid
            ? "bg-[#a5d4ef]"
            : "bg-white"
      } ${isPaid && "border border-[2px solid]"}`}
    >
      {/* Badge or Favorite Heart */}
      {isSelected || isOverlapping || isPaid ? (
        <View
          className={`absolute right-4 top-4 rounded-full px-4 py-2 ${
            isPaid ? "bg-[#a5d4ef]" : isOverlapping ? "bg-white" : "bg-white"
          }`}
        >
          <Text
            className={`font-medium font-roboto-500 ${isModifying ? "text-black/40" : "text-black"}`}
          >
            {getBadgeText()}
          </Text>
        </View>
      ) : (
        <Pressable
          onPress={handleFavoritePress}
          className="absolute right-4 top-4 z-10"
        >
          <HeartIcon color="#0471AF" fill={isFavorite ? "#0471AF" : "none"} />
        </Pressable>
      )}

      {/* Instructor Info */}
      <Pressable onPress={handleShowProfile}>
        <View className="flex flex-row gap-4">
          <Avatar uri={profileImage} size={48} />
          <View>
            <View className={`flex flex-row justify-start items-center gap-2`}>
              <Text
                className={`text-xl font-roboto-700 font-bold tracking-tight ${!isPaid ? "text-black" : "text-black/40"}`}
              >
                {instructorName}
              </Text>
              {isSelected ? <BlackVerifiedIcon /> : <VerifiedIcon />}
            </View>

            <View className={` flex flex-row justify-start items-center gap-1`}>
              <Text
                className={`text-sm font-roboto-400 font-normal ${!isPaid ? "text-black" : "text-black/40"}`}
              >
                4.50
              </Text>
              <EmptyStarIcon width={16} height={16} />
            </View>
          </View>
        </View>
      </Pressable>
      <View className={`mt-4 gap-2`}>
        <View className={` flex flex-row justify-start items-center gap-4`}>
          <TranslateIcon />
          <Text
            className={`font-medium ${!isPaid ? "text-black" : "text-black/40"}`}
          >
            {instructorLanguages.join(" | ")}
          </Text>
        </View>
        <View className={` flex flex-row justify-start items-center gap-4`}>
          <SkiingIcon />
          <Text
            className={`font-medium ${!isPaid ? "text-black" : "text-black/40"}`}
          >
            {title}
          </Text>
        </View>
      </View>

      {!isPaid && (
        <>
          {/* Divider */}

          <View className="my-6 h-[1px] bg-gray-200" />
          {/* Timing Options */}
          <Text className="font-roboto-700 mb-2">Time</Text>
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
                    option.price,
                  )
                }
                className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                  selectedTiming === option.label
                    ? "bg-[#0471af]"
                    : "bg-gray-100"
                }`}
              >
                {selectedTiming === option.label && <CheckMarkIcon />}
                <Text
                  className={`text-sm font-roboto-500 ${
                    selectedTiming === option.label
                      ? "text-white"
                      : "text-black"
                  }`}
                >
                  {option.label} | ${option.price.toFixed(2)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Meetup Points */}
          <Text className="font-roboto-700 mb-2 mt-4">Meetup point</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              gap: 12,
            }}
          >
            {meetupPoints.map((point) => (
              <TouchableOpacity
                key={point}
                onPress={() => handleMeetupPointSelect(point)}
                className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                  selectedMeetupPoint === point ? "bg-[#0471af]" : "bg-gray-100"
                }`}
              >
                {selectedMeetupPoint === point && <CheckMarkIcon />}
                <Text
                  className={`text-sm font-roboto-500 ${
                    selectedMeetupPoint === point ? "text-white" : "text-black"
                  }`}
                >
                  {point}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </>
      )}
    </View>
  );
};
