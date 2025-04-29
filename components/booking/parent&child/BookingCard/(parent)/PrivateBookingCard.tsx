import React, { useEffect, useState } from "react";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import RemoveSessionButton from "@/components/booking/RemoveSessionButton";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Avatar from "@/components/common/Avatar";
import Divider from "@/components/common/Divider";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import WhoIsAttending from "./WhoIsAttending";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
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
    children?: Partial<ChildUser>[],
  ) => void;
  children: Partial<ChildUser>[];
  isSummary?: boolean;
}

export const PrivateBookingCard: React.FC<PrivateBookingCardProps> = ({
  booking,
  isSelected,
  selectedTiming,
  onSelectTiming,
  children,
  isSummary,
}) => {
  const {
    removeSession,
    paidSessions,
    hasFullDayOverlap,
    isModifying,
    addChildrenToSession,
    getSelectedChildren,
    addMeetupPointToSession,
    getSelectedMeetupPoint,
  } = useBooking();
  const [isFavorite, setIsFavorite] = useState(false);
  const {
    title,
    price,
    instructorName,
    instructorLanguages,
    coachId,
    instructorAVGRate,
    instructorImage,
    locations,
    numberOfSpots
  } = booking;
  const timingOptions = [
    { label: "Full Day", price: price },
    { label: "Morning", price: price * 0.5 },
    { label: "Afternoon", price: price * 0.5 },
  ];
  const meetupPoints = ["Refuge", "Mzaar", "Junction"];
  const selectedMeetupPoint = getSelectedMeetupPoint(booking.id);

  const isPaid = paidSessions?.some(
    (session) => session.bookingId === booking.id,
  );
  useEffect(() => {
    if (isModifying) {
      const paidSession = paidSessions.find(
        (session) => session.bookingId === booking.id,
      );
      if (!paidSession) return;
      onSelectTiming(
        paidSession.timing,
        paidSession.price,
        paidSession.children,
      );
    }
  }, [booking.id, isModifying]);

  const { user } = useUser();
  const { data, isError, isLoading } = useApiQuery(
    ["children", user?.id?.toString() || ""],
    getChildren,
  );
  if (isLoading) return <Loading />;

  if (!data || isError) return <Error />;

  const selectedChildren = getSelectedChildren(booking.id);
  const preparedChildren = isPaid
    ? !isModifying
      ? paidSessions.find((session) => session.bookingId === booking.id)
          ?.children
      : data
    : data;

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
      handleMeetupPointSelect("");
    } else {
      onSelectTiming(option, price, selectedChildren);

      // If no meetup point is selected, automatically select the first point
      if (!selectedMeetupPoint) {
        handleMeetupPointSelect(meetupPoints[0]);
      }
    }
  };

  const handleMeetupPointSelect = (point: string) => {
    addMeetupPointToSession(booking.id, point);
  };

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: coachId as string, isTeacher: "true" },
    });
  };

  const handleFavoritePress = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <View
      className={`relative mb-4 rounded-3xl p-4 border-2 ${
        isSummary
          ? "bg-[#F5F5F5]"
          : isOverlapping
            ? "bg-[#f2dd6d]"
            : isSelected && !isPaid
              ? "bg-[#a5d4ef]"
              : "bg-white"
      } ${isModifying && isPaid ? "border-black" : "border-transparent"}`}
    >
      {/* Badge or Favorite Heart */}
      {isSelected || isOverlapping || isPaid ? (
        <View
          className={`absolute right-4 top-4 rounded-full px-4 py-2 ${
            isSummary
              ? ""
              : isPaid
                ? "bg-[#a5d4ef]"
                : isOverlapping
                  ? "bg-white"
                  : "bg-white"
          }`}
        >
          {isSummary ? (
            <RemoveSessionButton sessionId={booking.id} />
          ) : (
            <Text className={`font-medium font-roboto-500 text-black`}>
              {getBadgeText()}
            </Text>
          )}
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
          <Avatar source={getAvatarImage(instructorImage)} size={48} />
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
                {instructorAVGRate}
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
            {instructorLanguages?.join(" | ")}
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

      {(!isPaid || isModifying) && (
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
                    : isSummary
                      ? "bg-white"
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
            {locations?.map((point, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleMeetupPointSelect(point)}
                className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                  selectedMeetupPoint === point
                    ? "bg-[#0471af]"
                    : isSummary
                      ? "bg-white"
                      : "bg-gray-100"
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

      {preparedChildren &&
        preparedChildren.length > 0 &&
        (!isPaid || isModifying) && (
          <>
            <Divider className="bg-[#85A2B3] my-4" />
            <WhoIsAttending
              booking={booking}
              isPaid={isPaid}
              isModifying={isModifying}
              selectedChildren={selectedChildren}
              addChildrenToSession={addChildrenToSession}
              children={preparedChildren}
              isSummary={isSummary}
            />
          </>
        )}
    </View>
  );
};
