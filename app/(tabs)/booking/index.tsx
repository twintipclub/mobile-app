import { View } from "react-native";
import BookingCalendar from "@/components/booking/BookingCalendar/BookingCalendar";
import BookingFooter from "@/components/booking/BookingFooter";
import BookingHeader from "@/components/booking/BookingHeader";
import BookingList from "@/components/booking/BookingList";

const Booking = () => {
  return (
    <View className={`mb-56`}>
      <BookingHeader />
      <BookingCalendar />
      <BookingList />
      <BookingFooter />
    </View>
  );
};

export default Booking;
