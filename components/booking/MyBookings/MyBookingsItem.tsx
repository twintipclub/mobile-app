import { Text, View } from "react-native";
import dayjs from "dayjs";
import MyBookingCard from "./MyBookingCard";
import { MyBooking } from "./MyBookings";

type MyBookingsItemProps = {
  item: {
    date: string;
    data: MyBooking[];
  };
};

function MyBookingsItem({ item }: MyBookingsItemProps) {
  return (
    <View className="gap-4">
      <Text className="text-lg font-roboto-700 font-bold">
        {dayjs(item.date).format("MMMM D YYYY")}
      </Text>

      {item.data.map((booking, index) => (
        <MyBookingCard key={`my-booking-card-${index}`} data={booking} />
      ))}
    </View>
  );
}

export default MyBookingsItem;
