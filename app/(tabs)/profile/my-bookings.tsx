import { useState } from "react";
import MyBookingFooter from "@/components/booking/MyBookings/MyBookingFooter";
import MyBookingsList from "@/components/booking/MyBookings/MyBookingsList";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getMyBookings } from "@/services/profile/getMyBookings";
import { useApiQuery } from "@/hooks/useApiQuery";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

function MyBookings() {
  const [bookingsType, setBookingsType] = useState<"Private" | "Group">(
    "Group",
  );
  const { data, isError, isLoading } = useApiQuery(
    ["my-bookings"],
    getMyBookings,
  );

  if (isLoading) return <Loading />;

  if (!data || isError) return <Error />;

  if (!data.listData || data.listData.length === 0) {
    return <NoData text="No Bookings Found" />;
  }


  return (
    <ScreenContainer className="bg-white relative">
      <TitleHeader title="My Bookings" className="mb-8" />
      <MyBookingsList listData={data.listData} bookingsType={bookingsType} />
      <MyBookingFooter
        bookingsType={bookingsType}
        setBookingsType={setBookingsType}
      />
    </ScreenContainer>
  );
}

export default MyBookings;

// const DUMMY_BOOKINGS = [
//   {
//     date: "2024-12-1",
//     data: [
//       {
//         id: 1,
//         class: "Alpine Ski",
//         time: "8am to 4pm",
//         level: 5,
//         location: "Refuge",
//         coach: {
//           id: 1,
//           avatar: DummyProfileImage,
//           firstName: "Charbel",
//           lastName: "Doe",
//           languages: "English and French",
//         },
//         children: [
//           {
//             id: 1,
//             avatar: DummyProfileImage,
//           },
//           {
//             id: 2,
//             avatar: DummyProfileImage,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     date: "2024-12-05",
//     data: [
//       {
//         id: 2,
//         class: "Alpine Ski",
//         time: "8am to 4pm",
//         level: 5,
//         location: "Refuge",
//         coach: {
//           id: 2,
//           avatar: DummyProfileImage,
//           firstName: "Charbel",
//           lastName: "Doe",
//           languages: "English and French",
//         },
//         children: [
//           {
//             id: 3,
//             avatar: DummyProfileImage,
//           },
//         ],
//       },
//       {
//         id: 3,
//         class: "Alpine Ski",
//         time: "8am to 4pm",
//         level: 5,
//         location: "Refuge",
//         coach: {
//           id: 3,
//           avatar: DummyProfileImage,
//           firstName: "Charbel",
//           lastName: "Doe",
//           languages: "English and French",
//         },
//         children: [
//           {
//             id: 4,
//             avatar: DummyProfileImage,
//           },
//         ],
//       },
//     ],
//   },
// ];
