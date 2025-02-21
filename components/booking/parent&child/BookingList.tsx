import React from "react";
import { FlatList } from "react-native";
import { BookingCard as ChildBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/BookingCard";
import { PrivateBookingCard as ChildPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/PrivateBookingCard";
import { BookingCard as ParentBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/BookingCard";
import { PrivateBookingCard as ParentPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/PrivateBookingCard";
import { Booking } from "@/components/booking/parent&child/booking-types";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";

const CardComponentMap = {
  user: {
    Group: ParentBookingCard,
    Private: ParentPrivateBookingCard,
  },
  athlete: {
    Group: ChildBookingCard,
    Private: ChildPrivateBookingCard,
  },
};

const BookingList = ({ isSummary }: { isSummary?: boolean }) => {
  const {
    addSession,
    isBookingSelected,
    getSelectedTiming,
    bookingType,
    bookedSessions,
  } = useBooking();
  const { user } = useUser();
  const {
    data: children,
    isLoading,
    isError,
  } = useApiQuery(["children"], getChildren(user?.id as number));

  // Select the CardComponent using bracket notation
  const CardComponent =
    user?.role &&
    user.role !== "coach" &&
    CardComponentMap[user.role][bookingType];

  const preparedBookingData = isSummary
    ? bookings[bookingType].filter((booking) =>
        bookedSessions.some((session) => session.bookingId === booking.id),
      )
    : bookings[bookingType];

  return (
    <FlatList
      data={preparedBookingData}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        padding: isSummary ? 0 : 16,
        paddingBottom: isSummary ? 75 : 0,
      }}
      renderItem={({ item }) => {
        if (!CardComponent) return null;
        return (
          <CardComponent
            booking={item}
            isSelected={isBookingSelected(item.id)}
            selectedTiming={getSelectedTiming(item.id)}
            // @ts-ignore
            onSelectTiming={(timing, price, selectedChildren) =>
              addSession(item, timing, price, selectedChildren)
            }
            children={children || []}
            isSummary={isSummary}
          />
        );
      }}
    />
  );
};

export default BookingList;

const bookings: {
  [key: string]: Booking[];
} = {
  Group: [
    {
      id: "1",
      title: "Alpine Ski",
      timing: "8am to 4pm",
      price: 50,
      instructorName: "Charbel Doe",
      instructorLanguages: ["English", "French"],
      slope: "Refuge",
    },
    {
      id: "2",
      title: "Mountain Hike",
      timing: "9am to 5pm",
      price: 70,
      // instructorName: "Jane Smith",
      // instructorLanguages: ["Spanish", "English"],
      slope: "TBF",
    },
    {
      id: "3",
      title: "Surfing Lessons",
      timing: "10am to 6pm",
      price: 90,
      instructorName: "John Doe",
      instructorLanguages: ["English"],
      slope: "TBD",
    },
    {
      id: "4",
      title: "Alpine Ski",
      timing: "8am to 4pm",
      price: 50,
      instructorName: "Charbel Doe",
      instructorLanguages: ["English", "French"],
      slope: "TBD",
    },
    {
      id: "5",
      title: "Mountain Hike",
      timing: "9am to 5pm",
      price: 70,
      instructorName: "Jane Smith",
      instructorLanguages: ["Spanish", "English"],
      slope: "Refuge",
    },
    {
      id: "6",
      title: "Surfing Lessons",
      timing: "10am to 6pm",
      price: 90,
      instructorName: "John Doe",
      instructorLanguages: ["English"],
      slope: "Refuge",
    },
  ],
  Private: [
    {
      id: "1",
      title: "Alpine Ski",
      timing: "8am to 4pm",
      price: 50,
      instructorName: "Charbel Doe",
      instructorLanguages: ["English", "French"],
      slope: "Refuge",
    },
    {
      id: "2",
      title: "Mountain Hike",
      timing: "9am to 5pm",
      price: 70,
      instructorName: "Jane Smith",
      instructorLanguages: ["Spanish", "English"],
      slope: "TBF",
    },
    {
      id: "3",
      title: "Surfing Lessons",
      timing: "10am to 6pm",
      price: 90,
      instructorName: "John Doe",
      instructorLanguages: ["English"],
      slope: "TBD",
    },
    {
      id: "4",
      title: "Alpine Ski",
      timing: "8am to 4pm",
      price: 50,
      instructorName: "Charbel Doe",
      instructorLanguages: ["English", "French"],
      slope: "TBD",
    },
    {
      id: "5",
      title: "Mountain Hike",
      timing: "9am to 5pm",
      price: 70,
      instructorName: "Jane Smith",
      instructorLanguages: ["Spanish", "English"],
      slope: "Refuge",
    },
    {
      id: "6",
      title: "Surfing Lessons",
      timing: "10am to 6pm",
      price: 90,
      instructorName: "John Doe",
      instructorLanguages: ["English"],
      slope: "Refuge",
    },
  ],
};
