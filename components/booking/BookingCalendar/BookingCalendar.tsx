import React, { useRef, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import dayjs, { Dayjs } from "dayjs";
// import CalendarModal from "@/components/booking/BookingCalendar/CalendarModal";
import DaysList from "@/components/booking/BookingCalendar/DayList";
// import { CalendarModalHandle } from "@/components/booking/BookingCalendar/types";
import DateCalenderActionSheet from "@/components/common/DateCalenderActionSheet";
import { useCalendarDays } from "@/hooks/useCalendarDays";
import { CalendarIcon } from "@/constants/icons";

interface BookingCalendarProps {
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDay,
  onSelectDay,
}) => {
  // const calendarRef = useRef<CalendarModalHandle>(null);
  const calendarRef = useRef<BottomSheetModalMethods>(null);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());
  const days = useCalendarDays();

  console.log(selectedDay);

  const handleOpenCalendar = () => {
    // calendarRef.current?.openModal();
    calendarRef.current?.present();
  };

  return (
    <View>
      <View className="flex-row items-center bg-white p-2.5">
        <DaysList
          days={days}
          selectedDay={selectedDay}
          onDaySelect={onSelectDay}
        />
        <TouchableOpacity onPress={handleOpenCalendar} className="ml-2 p-2">
          <CalendarIcon />
        </TouchableOpacity>
        {/* <CalendarModal ref={calendarRef} /> */}
      </View>
      <DateCalenderActionSheet
        ref={calendarRef}
        title="Dates"
        pickerProps={{
          mode: "single",
          date: selectedDate,
          onChange: ({ date }) => {
            setSelectedDate(date as Dayjs);
          },
          minDate: dayjs().subtract(1, "day"),
        }}
      />
    </View>
  );
};

export default BookingCalendar;
