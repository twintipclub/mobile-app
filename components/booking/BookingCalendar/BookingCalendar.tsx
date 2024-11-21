import React, { useRef, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import CalendarModal from "@/components/booking/BookingCalendar/CalendarModal";
import DaysList from "@/components/booking/BookingCalendar/DayList";
import { CalendarModalHandle } from "@/components/booking/BookingCalendar/types";
import { useCalendarDays } from "@/hooks/useCalendarDays";
import { CalendarIcon } from "@/constants/icons";

const BookingCalendar: React.FC = () => {
  const calendarRef = useRef<CalendarModalHandle>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const days = useCalendarDays();

  const handleOpenCalendar = () => {
    calendarRef.current?.openModal();
  };

  return (
    <View className="flex-row items-center bg-white p-2.5">
      <DaysList
        days={days}
        selectedDay={selectedDay}
        onDaySelect={setSelectedDay}
      />
      <TouchableOpacity onPress={handleOpenCalendar} className="ml-2 p-2">
        <CalendarIcon />
      </TouchableOpacity>
      <CalendarModal ref={calendarRef} />
    </View>
  );
};

export default BookingCalendar;
