import { useRef } from "react";
import { TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import dayjs, { Dayjs } from "dayjs";
// import CalendarModal from "@/components/booking/BookingCalendar/CalendarModal";
import DaysList from "@/components/booking/BookingCalendar/DayList";
// import { CalendarModalHandle } from "@/components/booking/BookingCalendar/types";
import DateCalenderActionSheet from "@/components/common/DateCalenderActionSheet";
import { DayInfo } from "./types";
import { CalendarIcon } from "@/constants/icons";

interface BookingCalendarProps {
  selectedDate: Dayjs;
  onSelectDate: (date: Dayjs) => void;
  days: DayInfo[];
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDate,
  onSelectDate,
  days,
}) => {
  // const calendarRef = useRef<CalendarModalHandle>(null);
  const calendarRef = useRef<BottomSheetModalMethods>(null);

  const handleOpenCalendar = () => {
    // calendarRef.current?.openModal();
    calendarRef.current?.present();
  };

  return (
    <View>
      <View className="flex-row items-center bg-white p-2.5">
        <DaysList
          days={days}
          selectedDate={selectedDate}
          onDateSelect={onSelectDate}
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
            onSelectDate(date as Dayjs);
          },
          minDate: dayjs().subtract(1, "day"),
        }}
      />
    </View>
  );
};

export default BookingCalendar;
