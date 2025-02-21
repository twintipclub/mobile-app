import { Text, View } from "react-native";
import { EmptyFooter } from "@/components/booking/parent&child/BookingFooter";
import BookingList from "@/components/booking/parent&child/BookingList";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import { useBooking } from "@/store/booking-context";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

function BookingSummary() {
  const { bookedSessions } = useBooking();
  console.log(bookedSessions);

  return (
    <ScreenContainer className="bg-white relative">
      <TitleHeader title="Booking Summary" />
      <View className="mt-8">
        <Text className="text-lg font-bold font-roboto-700 mb-4">
          December 1 2024
        </Text>
        <BookingList isSummary />
      </View>
      <EmptyFooter className="absolute bottom-[34px] inset-x-0" />
    </ScreenContainer>
  );
}

export default BookingSummary;

const DUMMY_BOOKINGS = [
  {
    date: "2024-12-1",
    data: [
      {
        id: 1,
        class: "Alpine Ski",
        time: "8am to 4pm",
        level: 5,
        location: "Refuge",
        coach: {
          id: 1,
          avatar: DummyProfileImage,
          firstName: "Charbel",
          lastName: "Doe",
          languages: "English and French",
        },
        children: [
          {
            id: 1,
            avatar: DummyProfileImage,
          },
          {
            id: 2,
            avatar: DummyProfileImage,
          },
        ],
      },
    ],
  },
  {
    date: "2024-12-05",
    data: [
      {
        id: 2,
        class: "Alpine Ski",
        time: "8am to 4pm",
        level: 5,
        location: "Refuge",
        coach: {
          id: 2,
          avatar: DummyProfileImage,
          firstName: "Charbel",
          lastName: "Doe",
          languages: "English and French",
        },
        children: [
          {
            id: 3,
            avatar: DummyProfileImage,
          },
        ],
      },
      {
        id: 3,
        class: "Alpine Ski",
        time: "8am to 4pm",
        level: 5,
        location: "Refuge",
        coach: {
          id: 3,
          avatar: DummyProfileImage,
          firstName: "Charbel",
          lastName: "Doe",
          languages: "English and French",
        },
        children: [
          {
            id: 4,
            avatar: DummyProfileImage,
          },
        ],
      },
    ],
  },
];
