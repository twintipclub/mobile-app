import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import dayjs from "dayjs";
import MyBookingCard from "./MyBookingCard";
import { MyBooking } from "./MyBookings";

type MyBookingsItemProps = {
  item: {
    date: string;
    data: MyBooking[];
  };
};

const handleGoToClassSummary = (scheduleId: string) => {
  router.push({
    pathname: "/class-summary",
    params: { scheduleId: scheduleId },
  });
};
function MyBookingsItem({ item }: MyBookingsItemProps) {
  return (
    <View className="gap-4">
      {item.data.map((booking, index) => (
        <Pressable
          onPress={() => handleGoToClassSummary(booking.id as string)}
          key={index}
          className="mb-[32px]"
        >
          <Text className="text-lg font-roboto-700 font-bold mb-[16px]">
            {dayjs(item.date).format("MMMM D YYYY")}
          </Text>
          <MyBookingCard key={booking.id} data={booking} />
        </Pressable>
      ))}
    </View>
  );
}

export default MyBookingsItem;
