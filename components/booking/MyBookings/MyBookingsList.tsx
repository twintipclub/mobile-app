import { FlatList } from "react-native";
import { MyBooking } from "./MyBookings";
import MyBookingsItem from "./MyBookingsItem";

type MyBookingsListProps = {
  listData: {
    date: string;
    data: MyBooking[];
  }[];
};

function MyBookingsList({ listData }: MyBookingsListProps) {
  return (
    <FlatList
      data={listData}
      renderItem={({ item }) => <MyBookingsItem item={item} />}
      keyExtractor={(item) => item.date}
      contentContainerClassName="gap-4"
    />
  );
}

export default MyBookingsList;
