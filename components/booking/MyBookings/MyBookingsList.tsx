import { FlatList, Text } from "react-native";
import NoData from "@/components/ui/NoData";
import { MyBooking } from "./MyBookings";
import MyBookingsItem from "./MyBookingsItem";

type BookingType = "Group" | "Private";
type MyBookingsListProps = {
  listData: {
    date?: string;
    data: MyBooking[];
  }[];
  bookingsType: BookingType;
};

function MyBookingsList({ listData, bookingsType }: MyBookingsListProps) {
  // console.log("listDatalistDatalistDatalistDatalistData", listData);

 const filteredData = listData
    .map(item => ({
      date: item.date,
      data: item.data.filter(booking => 
        booking.class.toLowerCase() === bookingsType.toLowerCase()
      )
    }))
    .filter(item => item.data.length > 0);

  // console.log("listDatalist", listData.length);
  // console.log("filteredData", filteredData.length);
  // console.log("listDatalistDatalistData[0]", listData[0].data);
  // console.log("listDatalistDatalistData[1]", listData[1].data);


  return filteredData.length === 0 ? (
    <NoData
      text="No Bookings Yet!"
      goBackText="Book Now"
      hrefBackText="/booking"
    />
  ) : (
    <FlatList
      data={filteredData}
      renderItem={({ item }) => <MyBookingsItem item={item} />}
      keyExtractor={(item, index) => `${item.date}-${index}`}
      contentContainerClassName=""
    />
  );
}

export default MyBookingsList;
