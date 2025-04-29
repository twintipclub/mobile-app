import React, { useEffect } from "react";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RemoveSessionButton from "@/components/booking/RemoveSessionButton";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Divider from "@/components/common/Divider";
import ProfileInfo from "@/components/common/ProfileInfo";
import Chip from "@/components/ui/Chip";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import WhoIsAttending from "./WhoIsAttending";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
import { profileImage } from "@/constants/assets";
import { CheckMarkIcon, LandScapIcon } from "@/constants/icons";

interface BookingCardProps {
  booking: Booking;
  isSelected: boolean;
  selectedTiming: "Full Day" | "Morning" | "Afternoon" | null;
  onSelectTiming: (
    timing: "Full Day" | "Morning" | "Afternoon",
    price: number,
    selectedChildren?: Partial<ChildUser>[],
  ) => void;
  children: Partial<ChildUser>[];
  isSummary?: boolean;
}

export const BookingCard: React.FC<BookingCardProps> = ({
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
  } = useBooking();
  const {
    title,
    timing,
    price,
    instructorName,
    coachId,
    instructorLanguages,
    instructorImage,
    level,

  } = booking;
  const timingOptions = [
    { label: "Full Day", price: price },
    { label: "Morning", price: price * 0.5 },
    { label: "Afternoon", price: price * 0.5 },
  ];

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
  const isPaid = paidSessions?.some(
    (session) => session.bookingId === booking.id,
  );


  
  const selectedChildren = getSelectedChildren(booking.id);
  const preparedChildren = isPaid
    ? !isModifying
      ? paidSessions.find((session) => session.bookingId === booking.id)
          ?.children
      : data
    : data;

  const isOverlapping = selectedTiming === "Full Day" && hasFullDayOverlap();

  const handleTimingPress = (
    option: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => {
    if (selectedTiming === option) {
      removeSession(booking.id);
    } else {
      onSelectTiming(option, price, selectedChildren);
    }
  };

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: coachId as string, isTeacher: "true" },
    });
  };

  const handleGoToClassSummary = () => {
    router.push("/class-summary");
  };

  const getBadgeText = () => {
    if (isPaid && isModifying) return "Current";
    if (isPaid) return "Booked";
    if (isOverlapping) return "Overlap";
    return "Added";
  };

  // console.log("bookingssssssssssss" , booking);

  return (
    <Pressable
      className={`relative mb-4 rounded-3xl p-4 border-2 ${
        isSummary
          ? "bg-[#F5F5F5]"
          : isOverlapping
            ? "bg-[#f2dd6d]"
            : isSelected && !isPaid
              ? "bg-[#a5d4ef]"
              : "bg-white"
      } ${isModifying && isPaid ? "border-black" : "border-transparent"}`}
      onPress={isPaid && !isModifying ? handleGoToClassSummary : undefined}
    >
      {/* Badge */}
      {(isSelected || isOverlapping || isPaid) && (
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
            <Text className={`font-medium font-roboto-500 "text-black"`}>
              {getBadgeText()}
            </Text>
          )}
        </View>
      )}

      {/* Title and Timing */}
      <View className="space-y-1">
        <View className="flex-row justify-between items-center">
          <Text
            className={`text-2xl font-roboto-700 font-bold ${
              !isPaid ? "text-black" : "text-black/40"
            }`}
          >
            {title}
          </Text>
          {!(isSelected || isOverlapping || isPaid) && (
            <Chip className="bg-[#F5F5F5]">
              {booking.numberOfSpots}  Spots left
            </Chip>
          )}
        </View>
        <Text
          className={`text-base font-roboto-400 ${
            !isPaid ? "text-black" : "text-black/40"
          }`}
        >
          {timing} - {level}
        </Text>
      </View>

      <View
        className={`flex flex-row gap-2 items-center mt-2 ${isPaid ? "opacity-40" : ""}`}
      >
        <LandScapIcon />
        <Text>{booking.slope}</Text>
      </View>

      {/* Instructor Info */}
      {instructorName && instructorLanguages ? (
        <Pressable onPress={handleShowProfile}>
          <ProfileInfo
            info={{
              name: instructorName,
              avatarUrl: instructorImage,
              specialty: instructorLanguages.join(" and "),
            }}
            isPaid={isPaid}
            className="mt-4"
          />
        </Pressable>
      ) : (
        <ProfileInfo
          info={{
            name: "Instructor to be assigned soon",
          }}
          isPaid={isPaid}
          className="mt-4"
        />
      )}

      {/* Divider */}
      {(!isPaid || (isPaid && isModifying)) && (
        <View
          className={`my-6 h-[1px] ${isSummary ? "bg-[#85A2B3]" : "bg-gray-200"}`}
        />
      )}

      {/* Timing Options */}
      {(!isPaid || (isPaid && isModifying)) && (
        <View className="gap-2">
          <Text className="text-[16px] font-bold font-roboto-700">Time</Text>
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
                  selectedTiming === option.label
                    ? "bg-[#0471af]"
                    : isSummary
                      ? "bg-white"
                      : "bg-gray-100"
                }`}
              >
                {selectedTiming === option.label && <CheckMarkIcon />}
                <Text
                  className={`text-center text-base font-roboto-500 font-medium ${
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
        </View>
      )}

      {preparedChildren && preparedChildren.length > 0 && (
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
    </Pressable>
  );
};
