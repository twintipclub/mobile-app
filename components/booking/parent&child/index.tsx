import { useRef, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { GestureResponderEvent, View } from "react-native";
import dayjs, { Dayjs } from "dayjs";
import BookingCalendar from "@/components/booking/BookingCalendar/BookingCalendar";
import BookingFooter from "@/components/booking/parent&child/BookingFooter";
import BookingHeader from "@/components/booking/parent&child/BookingHeader";
import BookingList from "@/components/booking/parent&child/BookingList";
import SearchBar from "@/components/common/SearchBar";
import { useCalendarDays } from "@/hooks/useCalendarDays";
import { useBooking } from "@/store/booking-context";

const ParentChildBooking = () => {
  const { bookingType } = useBooking();
  const [querySearch, setQuerySearch] = useState<string>("");
  const days = useCalendarDays();
  const [selectedDate, setSelectedDate] = useState<Dayjs>(days[1].date);
  const touchStartRef = useRef<number>(0);

  const {
    modifyScheduleId,
    modifyDate,
    modifySlotId,
    modifyType,
    modifyStartTime,
    modifyEndTime,
  } = useLocalSearchParams<{
    modifyScheduleId: string;
    modifyDate: string;
    modifySlotId: string;
    modifyType: string;
    modifyStartTime: string;
    modifyEndTime: string;
  }>();
  // const parsedStudents = JSON.parse(modifyStudents);

  console.log(
    "slotttttttttttttttttttttttttttttttttttid",
    modifySlotId,
    modifyDate,
    modifyScheduleId,
    // parsedStudents,
  );

  const handleSelectDate = (date: Dayjs) => {
    setSelectedDate(date);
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
    <View className={`mb-40 relative h-full `}>
      <BookingHeader date={modifyDate ? dayjs(modifyDate) : selectedDate} />
      <BookingCalendar
        selectedDate={modifyDate ? dayjs(modifyDate) : selectedDate}
        onSelectDate={handleSelectDate}
        days={days}
      />
      {(modifyType
        ? modifyType.charAt(0).toUpperCase() + modifyType.slice(1)
        : bookingType) === "Private" && (
        <View className="p-4 bg-white">
          <SearchBar
            searchQuery={querySearch}
            setSearchQuery={setQuerySearch}
          />
        </View>
      )}
      <View
        className="flex-1 h-full pb-12"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <BookingList
          searchQuery={querySearch}
          selectedDate={modifyDate ? dayjs(modifyDate) : selectedDate}
        />
      </View>
      <BookingFooter />
    </View>
  );
};

export default ParentChildBooking;
