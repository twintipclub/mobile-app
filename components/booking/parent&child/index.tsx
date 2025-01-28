import { useState } from "react";
import { View } from "react-native";
import BookingCalendar from "@/components/booking/BookingCalendar/BookingCalendar";
import BookingFooter from "@/components/booking/parent&child/BookingFooter";
import BookingHeader from "@/components/booking/parent&child/BookingHeader";
import BookingList from "@/components/booking/parent&child/BookingList";

const ParentChildBooking = () => {
  const [selectedDay, setSelectedDay] = useState<number>(0);

  const handleSelectDay = (day: number) => {
    setSelectedDay(day);
  };

  return (
    <View className={`mb-56`}>
      <BookingHeader />
      <BookingCalendar
        selectedDay={selectedDay}
        onSelectDay={handleSelectDay}
      />
      <BookingList />
      <BookingFooter />
    </View>
  );
};

export default ParentChildBooking;
