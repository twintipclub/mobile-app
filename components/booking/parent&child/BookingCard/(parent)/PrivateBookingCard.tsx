import React, { useEffect, useRef, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { getTimingFromTimeRange } from "@/lib/getTimingFromTimeRange";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import Toast from "react-native-root-toast";
import RemoveSessionButton from "@/components/booking/RemoveSessionButton";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Avatar from "@/components/common/Avatar";
import Divider from "@/components/common/Divider";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
// import NoData from "@/components/ui/NoData";
import WhoIsAttending from "./WhoIsAttending";
import { addSlotToBooking } from "@/services/booking/addSlotToBooking";
import { deleteScheduledSlot } from "@/services/booking/deleteScheduledSlot";
import { getSessionById } from "@/services/booking/getSessionById";
import { getChildren } from "@/services/child/getChildren";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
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
    meetupPoint?: string,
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
    hasOverlap,
    isModifying,
    addChildrenToSession,
    getSelectedChildren,
    addMeetupPointToSession,
    getSelectedMeetupPoint,
    clearChildrenFromSession,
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
    numberOfSpots,
    locationsId,
    id,
    schedule,
    isBooked,
  } = booking;

  const { modifyScheduleId, modifySlotId } = useLocalSearchParams<{
    modifyScheduleId: string;
    modifySlotId: string;
  }>();
  const { data: modifyBooking } = useApiQuery(
    ["get-session-by-id", modifyScheduleId],
    getSessionById(modifyScheduleId),
  );
  const sessionWillModify =
    isModifying && modifySlotId === booking.id.toString();
  // Timing options:
  const timingOptions = [
    { label: "Full Day", price: price },
    { label: "Morning", price: price * 0.5 },
    { label: "Afternoon", price: price * 0.5 },
  ];

  // Map each location name to its ID:
  const fullLocations =
    locations?.map((loc, idx) => ({
      name: loc,
      id: locationsId?.[idx]?.toString() ?? "",
    })) || [];

  const isPaid = Boolean(isBooked);
  const [schaduleID, setSchaduleID] = useState<number>();

  const existingTiming = getTimingFromTimeRange(
    modifyBooking?.startTime ?? "",
    modifyBooking?.endTime ?? "",
  );
  const [pendingTiming, setPendingTiming] = useState<{
    timing: "Full Day" | "Morning" | "Afternoon";
    price: number;
  } | null>(
    existingTiming && sessionWillModify
      ? existingTiming
      : selectedTiming
        ? { timing: selectedTiming, price: price }
        : null,
  );
  
  // Which meetup point is selected in local state:
  const [meetupPointId, setMeetupPointId] = useState<string>(
    modifyBooking?.locationId
      ? modifyBooking?.locationId.toString()
      : getSelectedMeetupPoint(booking.id) || "",
  );

  // If we are editing an existing (paid) session, prefill:
  useEffect(() => {
    if (isModifying && modifySlotId === booking.id.toString()) {
      const paidSession = paidSessions.find(
        (session) => session.bookingId === booking.id,
      );
      if (!paidSession) return;

      const existingTiming = getTimingFromTimeRange(
        modifyBooking?.startTime ?? "",
        modifyBooking?.endTime ?? "",
      );

      console.log("existingTiming", existingTiming);

      // Restore timing + price + children in context:
      onSelectTiming(
        paidSession.timing,
        paidSession.price,
        paidSession.children,
      );

      // Restore meetupPoint in context & local state if needed:
      if (paidSession.meetupPoint) {
        addMeetupPointToSession(booking.id, paidSession.meetupPoint);
        const matched = fullLocations.find(
          (l) => l.name === paidSession.meetupPoint,
        );
        if (matched) {
          setMeetupPointId(matched.id);
        }
      }
    }
  }, [booking.id, isModifying]);

  const { user } = useUser();
  const queryClient = useQueryClient();
  const {
    data: childrenFromApi,
    isError,
    isLoading,
  } = useApiQuery(["children", user?.id?.toString() || ""], getChildren);

  const { mutate } = useApiMutation({
    mutationKey: ["add-slot-to-booking"],
    mutationFn: addSlotToBooking,
  });

  // Who is currently selected (from context):
  const selectedChildren =
    isModifying &&
    modifySlotId === booking.id.toString() &&
    modifyBooking?.students
      ? modifyBooking?.students
      : getSelectedChildren(booking.id);

  // -------------------
  const lastSessionKey = useRef<string | null>(null);

  const makeSessionKey = () => {
    if (!pendingTiming) return null;
    if (selectedChildren.length === 0) return null;
    if (!meetupPointId) return null;

    // Sort child IDs so ordering doesn't matter:
    const childIds = selectedChildren
      .map((c) => c.id?.toString() ?? "")
      .sort()
      .join(",");

    return `${pendingTiming.timing}_${childIds}_${meetupPointId}`;
  };

  useEffect(() => {
    const key = makeSessionKey();

    if (key === null) {
      // removeSession(booking.id);
      lastSessionKey.current = null;
      return;
    }

    if (key !== lastSessionKey.current) {
      const priceToUse = pendingTiming!.price;
      onSelectTiming(
        pendingTiming!.timing,
        priceToUse,
        selectedChildren,
        meetupPointId,
      );
      lastSessionKey.current = key;
    }
  }, [pendingTiming, selectedChildren.length, meetupPointId, booking.id]);

  useEffect(() => {
    if (isModifying && sessionWillModify) {
      console.log("modified");
      console.log("meetupPointId", meetupPointId);
      console.log("selectedTiming", selectedTiming);
      console.log("selectedChildren", selectedChildren);
    } else if (
      selectedTiming &&
      selectedChildren.length > 0 &&
      meetupPointId &&
      isModifying === false
    ) {
      mutate(
        {
          slotId: id,
          athletes: selectedChildren.map((child) => ({
            id: child.id?.toString() ?? "",
          })),
          locationId: meetupPointId,
        },
        {
          onError: (error) => {
            Toast.show(
              "Something went wrong while booking a session, please try again later",
              {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "red",
                textColor: "white",
              },
            );
            console.log("error", error.message);
          },
          onSuccess: (data) => {
            console.log("Session added to cart successfully");
            // schedule.id = data.data.scheduleId;
            setSchaduleID(data.data.scheduleId);
            Toast.show("Session added to cart successfully.", {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "green",
              textColor: "white",
            });
            console.log(
              "Session added to cart successfully ",
              data.data.scheduleId,
            );
            // console.log("schedule.id ", schedule.id);

            queryClient.invalidateQueries({
              queryKey: ["bookable-slots"],
            });
            queryClient.invalidateQueries({
              queryKey: ["active-booking"],
            });

            console.log("active");
          },
        },
      );
    }
  }, [
    selectedTiming,
    selectedChildren.length,
    getSelectedMeetupPoint(booking.id),
  ]);

  const deleteScheduleMutate = useApiMutation({
    mutationKey: ["delete-Scheduled-Slot"],
    mutationFn: deleteScheduledSlot,
  });

  const deleteScheduleSlot = (scheduleId: string | number) => {
    deleteScheduleMutate.mutate(
      {
        scheduleId: schaduleID?.toString() ?? "",
      },
      {
        onError: (error) => {
          console.log("some thing went wrong in deleting slot", error);
          Toast.show(
            "some thing went wrong while removing session from cart.",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
        },
        onSuccess: () => {
          console.log("scheduleId", schaduleID);
          Toast.show("Removed successfully from cart.", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
          console.log("deleted successfully from cart.");
        },
      },
    );
  };

  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  const preparedChildren = isPaid
    ? !isModifying
      ? paidSessions.find((session) => session.bookingId === booking.id)
          ?.children
      : childrenFromApi
    : childrenFromApi;

  const isOverlapping = selectedTiming
    ? hasOverlap(selectedTiming, dayjs(booking.date))
    : false;

  const getBadgeText = () => {
    if (isModifying && modifySlotId === booking.id.toString()) return "Current";
    if (isPaid) return "Booked";
    if (isOverlapping) return "Overlap";
    // Show “Added” only if context has timing + meetupPoint + ≥1 child
    return selectedTiming &&
      getSelectedChildren(booking.id).length > 0 &&
      meetupPointId
      ? "Added"
      : "";
  };

  const handleTimingPress = (
    option: "Full Day" | "Morning" | "Afternoon",
    optPrice: number,
  ) => {
    // If the user presses the same time again → we cancel the selection and clear the meeting point
    if (pendingTiming?.timing === option) {
      deleteScheduleSlot(schaduleID ?? "");
      setPendingTiming(null);
      setMeetupPointId("");
      addMeetupPointToSession(booking.id, "");
      clearChildrenFromSession(booking.id);
      return;
    }

    // Otherwise we set only pendingTiming (without automatically choosing a meeting point)
    setPendingTiming({ timing: option, price: optPrice });
    // We don't specify a meeting point here. The user will manually select the location below.
  };

  const handleMeetupPointSelect = (loc: { name: string; id: string }) => {
    setMeetupPointId(loc.id);
    addMeetupPointToSession(booking.id, loc.id);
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
            : isSelected &&
                !isPaid &&
                selectedTiming &&
                meetupPointId &&
                selectedChildren.length > 0
              ? "bg-[#a5d4ef]"
              : "bg-white"
      } ${isModifying && isPaid && modifySlotId === booking.id.toString() ? "border-black" : "border-transparent"}`}
    >
      {/* Badge / Favorite */}
      {isSelected || isOverlapping || isPaid ? (
        <Pressable
          onPress={() => {
            if (!isPaid) {
              // If the session has not been pushed yet: Remove the session locally and from the context
              removeSession(booking.id);
              deleteScheduleSlot(schaduleID ?? "");
              setPendingTiming(null);
              setMeetupPointId("");
              addMeetupPointToSession(booking.id, "");
              clearChildrenFromSession(booking.id);
            }
            if (isPaid && !isModifying) {
              router.push({
                pathname: "/class-summary",
                params: { scheduleId: schedule.id },
              });
            }
          }}
          className={`absolute right-4 top-4 rounded-full px-4 py-2 z-[9999] ${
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
            <RemoveSessionButton
              scheduleId={schedule.id}
              sessionId={booking.id}
            />
          ) : (
            getBadgeText() && (
              <Text className="font-medium font-roboto-500 text-black">
                {getBadgeText()}
              </Text>
            )
          )}
        </Pressable>
      ) : (
        <Pressable
          onPress={handleFavoritePress}
          className="absolute right-4 top-4 z-10"
        >
          <HeartIcon color="#0471AF" fill={isFavorite ? "#0471AF" : "none"} />
        </Pressable>
      )}

      {/* Instructor Info */}
      <Pressable onPress={handleShowProfile} className="flex-row gap-4">
        <Avatar source={getAvatarImage(instructorImage)} size={48} />
        <View>
          <View className="flex-row items-center gap-2">
            <Text
              className={`text-xl font-roboto-700 ${
                !isPaid ? "text-black" : "text-black/40"
              }`}
            >
              {instructorName}
            </Text>
            {isSelected ? <BlackVerifiedIcon /> : <VerifiedIcon />}
          </View>
          <View className="flex-row items-center gap-1">
            <Text
              className={`text-sm font-roboto-400 ${
                !isPaid ? "text-black" : "text-black/40"
              }`}
            >
              {instructorAVGRate}
            </Text>
            <EmptyStarIcon width={16} height={16} />
          </View>
        </View>
      </Pressable>

      <View className="mt-4 gap-2">
        <View className="flex-row items-center gap-4">
          <TranslateIcon />
          <Text
            className={`font-medium ${
              !isPaid ? "text-black" : "text-black/40"
            }`}
          >
            {instructorLanguages?.join(" | ")}
          </Text>
        </View>
        <View className="flex-row items-center gap-4">
          <SkiingIcon />
          <Text
            className={`font-medium ${
              !isPaid ? "text-black" : "text-black/40"
            }`}
          >
            {title}
          </Text>
        </View>
      </View>

      {(!isPaid || (isModifying && modifySlotId === booking.id.toString())) && (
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
                onPress={() => {
                  handleTimingPress(
                    option.label as "Full Day" | "Morning" | "Afternoon",
                    option.price,
                  );
                }}
                className={`flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                  pendingTiming?.timing === option.label
                    ? "bg-[#0471af]"
                    : isSummary
                      ? "bg-white"
                      : "bg-gray-100"
                }`}
              >
                {pendingTiming?.timing === option.label && <CheckMarkIcon />}
                <Text
                  className={`text-sm font-roboto-500 ${
                    pendingTiming?.timing === option.label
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
            {fullLocations.map((loc) => (
              <TouchableOpacity
                key={loc.id}
                onPress={() => handleMeetupPointSelect(loc)}
                className={`flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                  meetupPointId === loc.id
                    ? "bg-[#0471af]"
                    : isSummary
                      ? "bg-white"
                      : "bg-gray-100"
                }`}
              >
                {meetupPointId === loc.id && <CheckMarkIcon />}
                <Text
                  className={`text-sm font-roboto-500 ${
                    meetupPointId === loc.id ? "text-white" : "text-black"
                  }`}
                >
                  {loc.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </>
      )}

      {
        // preparedChildren &&
        // preparedChildren.length > 0 &&
        (!isPaid || isModifying) && (
          <>
            <Divider className="bg-[#85A2B3] my-4" />
            <WhoIsAttending
              booking={booking}
              isPaid={isPaid}
              isModifying={isModifying}
              selectedChildren={selectedChildren}
              price={pendingTiming?.price || price}
              addChildrenToSession={addChildrenToSession}
              children={preparedChildren ?? []}
              isSummary={isSummary}
              meetupPoint={meetupPointId}
            />
          </>
        )
      }
    </View>
  );
};
