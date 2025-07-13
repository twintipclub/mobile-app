import React, { useEffect, useRef, useState } from "react";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Portal } from "react-native-paper";
import { splitTimeToHoursAndMinutes } from "@/lib/splitTimeToHoursAndMinutes";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { TimePickerModal } from "react-native-paper-dates";
import Toast from "react-native-root-toast";
import NoSessions from "@/components/booking/NoSessions";
import RemoveSessionButton from "@/components/booking/RemoveSessionButton";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Divider from "@/components/common/Divider";
import ProfileInfo from "@/components/common/ProfileInfo";
import Chip from "@/components/ui/Chip";
import Error from "@/components/ui/Error";
import WhoIsAttending from "./WhoIsAttending";
import { addSlotToBooking } from "@/services/booking/addSlotToBooking";
import { deleteScheduledSlot } from "@/services/booking/deleteScheduledSlot";
import { getChildren } from "@/services/child/getChildren";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
import { LandScapIcon } from "@/constants/icons";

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
    hasOverlap,
    isModifying,
    addChildrenToSession,
    getSelectedChildren,
    clearChildrenFromSession,
  } = useBooking();

  const {
    id,
    title,
    timing,
    price,
    instructorName,
    coachId,
    instructorLanguages,
    instructorImage,
    level,
    endTime,
    startTime,
    schedule,
    isBooked,
  } = booking;

  const locationsId = [1, 2];
  const locations = ["Location static A", "Location static B"];
  const queryClient = useQueryClient();

  const [schaduleID, setSchaduleID] = useState<number>();

  const MINIMUM_DURATION_MINUTES = 30;

  const [fromTime, setFromTime] = useState<Date | null>(null);
  const [toTime, setToTime] = useState<Date | null>(null);
  const [calculatedPrice, setCalculatedPrice] = useState<number>(0);
  const [fromVisible, setFromVisible] = useState(false);
  const [toVisible, setToVisible] = useState(false);

  const startTimeSplit = splitTimeToHoursAndMinutes(startTime ?? "");
  const endTimeSplit = splitTimeToHoursAndMinutes(endTime ?? "");

  const showToast = (message: string) => {
    Toast.show(message, { duration: Toast.durations.SHORT });
  };

  const onDismissFrom = () => setFromVisible(false);
  const onDismissTo = () => setToVisible(false);

  const onConfirmFrom = ({ hours, minutes }: any) => {
    const selected = new Date();
    selected.setHours(hours);
    selected.setMinutes(minutes);

    const start = new Date();
    start.setHours(startTimeSplit.hours);
    start.setMinutes(startTimeSplit.minutes);

    const maxFrom = new Date();
    maxFrom.setHours(endTimeSplit.hours);
    maxFrom.setMinutes(endTimeSplit.minutes - MINIMUM_DURATION_MINUTES);

    // if (selected < start) {
    //   showToast("Start time can't be before session start");
    //   return;
    // }
    // if (selected > maxFrom) {
    //   showToast("Start time must be at least 30 mins before session end");
    //   return;
    // }

    const autoToTime = new Date(selected.getTime());
    autoToTime.setMinutes(autoToTime.getMinutes() + MINIMUM_DURATION_MINUTES);

    setFromTime(selected);
    setToTime(autoToTime); // auto-fill “To” = “From + 30m”
    setFromVisible(false);
  };

  const onConfirmTo = ({ hours, minutes }: any) => {
    if (!fromTime) {
      showToast("Select from time first");
      return;
    }
    const selected = new Date();
    selected.setHours(hours);
    selected.setMinutes(minutes);

    const minToTime = new Date(fromTime.getTime());
    minToTime.setMinutes(minToTime.getMinutes() + MINIMUM_DURATION_MINUTES);

    const maxEnd = new Date();
    maxEnd.setHours(endTimeSplit.hours);
    maxEnd.setMinutes(endTimeSplit.minutes);

    // if (selected < minToTime) {
    //   showToast(`Minimum duration is ${MINIMUM_DURATION_MINUTES} mins`);
    //   return;
    // }
    // if (selected > maxEnd) {
    //   showToast("End time can't be after the session end");
    //   return;
    // }

    setToTime(selected);
    setToVisible(false);
  };

  // ----------------------------------------------------------------------------
  // 1) Grab the array of children currently selected, from context:
  const selectedChildren = getSelectedChildren(booking.id);

  // 2) Create a ref to prevent infinite re-calls:
  const sessionAddedRef = useRef(false);

  // ----------------------------------------------------------------------------
  // 3) Revised effect that watches fromTime, toTime, and selectedChildren:
  useEffect(() => {
    // A) If either time is missing → remove + reset the “lock.”
    if (!fromTime || !toTime) {
      // removeSession(booking.id);
      sessionAddedRef.current = false;
      return;
    }

    // B) If no children are selected → remove + reset the “lock.”
    if (selectedChildren.length === 0) {
      // removeSession(booking.id);
      sessionAddedRef.current = false;
      return;
    }

    // C) If the times are invalid (from ≥ to) → show toast + remove + reset lock.
    if (fromTime >= toTime) {
      setCalculatedPrice(0);
      showToast("Start time must be before end time");
      // removeSession(booking.id);
      sessionAddedRef.current = false;
      return;
    }

    // D) Otherwise, we have a valid (from < to) AND ≥1 child.
    //    Compute the price exactly as before:
    const fromHour = fromTime.getHours();
    const toHour = toTime.getHours();
    const noon = 12;

    let priceToUse = 0;
    if (toHour <= noon) {
      priceToUse = 75;
    } else if (fromHour >= noon) {
      priceToUse = 75;
    } else {
      priceToUse = 150;
    }

    // E) If we have never “added” this session yet, do so now:
    if (!sessionAddedRef.current) {
      setCalculatedPrice(priceToUse);
      onSelectTiming("Full Day", priceToUse, selectedChildren);
      sessionAddedRef.current = true;
      return;
    }

    // F) If we already “added” it before, check if the price changed;
    //    if the price changed, re-call onSelectTiming with the new price:
    if (calculatedPrice !== priceToUse) {
      setCalculatedPrice(priceToUse);
      onSelectTiming("Full Day", priceToUse, selectedChildren);
    }
    // (If neither condition holds, do nothing—prevents a loop.)
  }, [fromTime, toTime, selectedChildren.length, selectedTiming, booking.id]);

  // ----------------------------------------------------------------------------
  // (The rest of your code stays exactly the same.)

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

  const isPaid = isBooked;

  const preparedChildren = isPaid
    ? !isModifying
      ? paidSessions.find((session) => session.bookingId === booking.id)
          ?.children
      : data
    : data;

  const { mutate } = useApiMutation({
    mutationKey: ["add-slot-to-booking"],
    mutationFn: addSlotToBooking,
  });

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

  useEffect(() => {
    // Only call mutate if both timing and children are selected
    if (selectedTiming && selectedChildren.length > 0) {
      mutate(
        {
          slotId: id,
          athletes:
            selectedChildren.map((child) => {
              return { id: child.id?.toString() ?? "" };
            }) || [],
          locationId: locationsId[0],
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
            setSchaduleID(data.data.scheduleId);

            Toast.show("Session added to cart successfully", {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "green",
              textColor: "white",
            });
            queryClient.invalidateQueries({
              queryKey: ["bookable-slots"],
            });
            queryClient.invalidateQueries({
              queryKey: ["active-booking"],
            });
            console.log("schaduleID from new session added", schaduleID);
          },
        },
      );
    }
  }, [selectedTiming, selectedChildren?.length]);

  const isOverlapping = selectedTiming
    ? hasOverlap(selectedTiming, dayjs(booking.date))
    : false;

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: coachId as string, isTeacher: "true" },
    });
  };

  const handleGoToClassSummary = () => {
    router.push({
      pathname: "/class-summary",
      params: { scheduleId: schedule.id },
    });
  };

  const getBadgeText = () => {
    if (isPaid && isModifying) return "Current";
    if (isPaid) return "Booked";
    if (isOverlapping) return "Overlap";
    return selectedTiming && selectedChildren.length > 0 ? "Added" : "";
  };

  if (isError) return <Error />;

  return (
    <Pressable
      className={`relative mb-4 rounded-3xl p-4 border-2 ${
        isSummary
          ? "bg-[#F5F5F5]"
          : isOverlapping
            ? "bg-[#f2dd6d]"
            : isSelected &&
                !isPaid &&
                selectedTiming &&
                selectedChildren.length > 0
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
            <RemoveSessionButton
              scheduleId={schedule.id}
              sessionId={booking.id}
            />
          ) : (
            <Text className="font-medium font-roboto-500 text-black">
              {getBadgeText() === "Added" ? (
                <Pressable
                  onPress={() => {
                    deleteScheduleSlot(schaduleID ?? "");
                    removeSession(booking.id);
                    setFromTime(null);
                    setToTime(null);
                    setCalculatedPrice(0);
                    onSelectTiming(null as any, 0);
                    clearChildrenFromSession(booking.id);
                  }}
                >
                  <Text className="font-medium font-roboto-500 text-black">
                    Added
                  </Text>
                </Pressable>
              ) : (
                getBadgeText()
              )}
            </Text>
          )}
        </View>
      )}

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
              {booking.numberOfSpots} Spots left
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
        className={`flex flex-row gap-2 items-center mt-2 ${
          isPaid ? "opacity-40" : ""
        }`}
      >
        <LandScapIcon />
        <Text>{locations?.[0] || ""}</Text>
      </View>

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
          info={{ name: "Instructor to be assigned soon" }}
          isPaid={isPaid}
          className="mt-4"
        />
      )}

      {(!isPaid || (isPaid && isModifying)) && (
        <View
          className={`my-6 h-[1px] ${
            isSummary ? "bg-[#85A2B3]" : "bg-gray-200"
          }`}
        />
      )}

      {(!isPaid || (isPaid && isModifying)) && (
        <View className="gap-4">
          <View className="flex flex-row items-center justify-between">
            <Text className="text-[16px] font-bold font-roboto-700">Time</Text>
            {calculatedPrice !== 0 && (
              <Text className="text-lg font-roboto-500 mt-2">
                $ {calculatedPrice}
              </Text>
            )}
          </View>
          <View className="flex flex-row gap-2">
            <Text
              className="!text-black px-5 py-2 border border-gray-500 rounded-full"
              onPress={() => {
                if (fromTime) {
                  deleteScheduleSlot(schaduleID || "");
                  setFromTime(null);
                  setToTime(null);
                  setCalculatedPrice(0);
                  removeSession(booking.id);
                  onSelectTiming(null as any, 0);
                  clearChildrenFromSession(booking.id);
                  return;
                }
                setFromVisible(true);
              }}
            >
              From:{" "}
              {fromTime
                ? fromTime.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : `00:00`}
            </Text>

            <Text
              className="!text-black px-5 py-2 border border-gray-500 rounded-full"
              onPress={() => {
                setToVisible(true);
              }}
            >
              To:{" "}
              {toTime
                ? toTime.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : `00:00`}
            </Text>
          </View>

          <Portal>
            <TimePickerModal
              visible={fromVisible}
              onDismiss={onDismissFrom}
              onConfirm={onConfirmFrom}
              hours={startTimeSplit.hours}
              minutes={startTimeSplit.minutes}
              label="Starting Time"
              uppercase={false}
              cancelLabel="Cancel"
              confirmLabel="Submit"
              locale="en"
            />

            <TimePickerModal
              visible={toVisible}
              onDismiss={onDismissTo}
              onConfirm={onConfirmTo}
              hours={
                fromTime
                  ? new Date(
                      fromTime.getTime() + MINIMUM_DURATION_MINUTES * 60000,
                    ).getHours()
                  : endTimeSplit.hours
              }
              minutes={
                fromTime
                  ? new Date(
                      fromTime.getTime() + MINIMUM_DURATION_MINUTES * 60000,
                    ).getMinutes()
                  : endTimeSplit.minutes
              }
              label="End Time"
              uppercase={false}
              cancelLabel="Cancel"
              confirmLabel="Submit"
              locale="en"
            />
          </Portal>
        </View>
      )}

      {/* {preparedChildren && preparedChildren.length > 0 && ( */}
      <>
        <Divider className="bg-[#85A2B3] my-4" />
        <WhoIsAttending
          booking={booking}
          isPaid={isPaid}
          isModifying={isModifying}
          selectedChildren={selectedChildren}
          price={calculatedPrice}
          addChildrenToSession={addChildrenToSession}
          children={preparedChildren || []}
          isSummary={isSummary}
        />
      </>
      {/* // )} */}
    </Pressable>
  );
};
