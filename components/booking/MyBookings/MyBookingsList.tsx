import { FlatList } from "react-native";
import { MyBooking } from "./MyBookings";
import MyBookingsItem from "./MyBookingsItem";

type BookingType = "Group" | "Private";
type MyBookingsListProps = {
  listData: {
    date: string;
    data: MyBooking[];
  }[];
  bookingsType: BookingType;
};

function MyBookingsList({ listData, bookingsType }: MyBookingsListProps) {
  const filteredListData = listData.map((item) => ({
    ...item,
    data: item.data.filter(
      (booking) => booking.class?.toLowerCase() === bookingsType.toLowerCase(),
    ),
  }));

  return (
    <FlatList
      data={filteredListData}
      renderItem={({ item }) => <MyBookingsItem item={item} />}
      keyExtractor={(item, index) => `${item.date}-${index}`}
      contentContainerClassName=""
    />
  );
}

export default MyBookingsList;
