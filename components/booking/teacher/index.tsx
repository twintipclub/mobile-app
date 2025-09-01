import { useRef, useState } from "react";
import { GestureResponderEvent, View } from "react-native";
import { Dayjs } from "dayjs";
import ScreenContainer from "@/components/common/ScreenContainer";
import BookingCalendar from "../BookingCalendar/BookingCalendar";
import Footer from "./Footer";
import GroupSessionsList from "./GroupClassesList";
import Header from "./Header";
import PrivateSessionsList from "./PrivateSessionsList";
import { useCalendarDays } from "@/hooks/useCalendarDays";

export type SessionType = "group-classes" | "private-sessions";

export default function TeacherBooking() {
  const [sessionType, setSessionType] = useState<SessionType>("group-classes");
  const days = useCalendarDays();
  const [selectedDate, setSelectedDate] = useState<Dayjs>(days[1].date);
  const touchStartRef = useRef<number>(0);

  const handleSelectDate = (date: Dayjs) => {
    setSelectedDate(date);
  };

  const handleSessionTypeChanges = (value: SessionType) => {
    setSessionType(value);
  };

  const handleTouchStart = (e: GestureResponderEvent) => {
    // setTouchStart(e.nativeEvent.pageX);
    touchStartRef.current = e.nativeEvent.pageX;
  };

  const handleTouchEnd = (e: GestureResponderEvent) => {
    const swipeDistance = touchStartRef.current - e.nativeEvent.pageX;
    const minSwipeDistance = 10;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        // Swipe left - next day
        const nextDate = selectedDate.add(1, "day");
        if (nextDate.isBefore(days[days.length - 1].date.add(1, "day"))) {
          handleSelectDate(nextDate);
        }
      } else {
        // Swipe right - previous day
        const prevDate = selectedDate.subtract(1, "day");
        if (prevDate.isAfter(days[0].date.subtract(1, "day"))) {
          handleSelectDate(prevDate);
        }
      }
    }
  };

  return (
    <>
      <View className="gap-4 p-4 bg-white">
        <Header date={selectedDate} />
        <BookingCalendar
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
          days={days}
        />
      </View>

      <ScreenContainer className="pt-4 gap-4 pb-2">
        <View
          className="flex-1 h-full pb-12"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {sessionType === "group-classes" && (
            <GroupSessionsList selectedDate={selectedDate} />
          )}
          {sessionType === "private-sessions" && (
            <PrivateSessionsList selectedDate={selectedDate} />
          )}
        </View>
        <Footer
          sessionTypeChanges={sessionType}
          onSessionTypeChanges={handleSessionTypeChanges}
        />
      </ScreenContainer>
    </>
  );
}
