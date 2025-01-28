import React from "react";
import { FlatList } from "react-native";
import { BookingCard as ChildBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/BookingCard";
import { PrivateBookingCard as ChildPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/PrivateBookingCard";
import { BookingCard as ParentBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/BookingCard";
import { PrivateBookingCard as ParentPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/PrivateBookingCard";
import { Booking } from "@/components/booking/parent&child/booking-types";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";

const bookings: Booking[] = [
  {
    id: "1",
    title: "Alpine Ski",
    timing: "8am to 4pm",
    price: 50,
    instructorName: "Charbel Doe",
    instructorLanguages: ["English", "French"],
  },
  {
    id: "2",
    title: "Mountain Hike",
    timing: "9am to 5pm",
    price: 70,
    instructorName: "Jane Smith",
    instructorLanguages: ["Spanish", "English"],
  },
  {
    id: "3",
    title: "Surfing Lessons",
    timing: "10am to 6pm",
    price: 90,
    instructorName: "John Doe",
    instructorLanguages: ["English"],
  },
  {
    id: "4",
    title: "Alpine Ski",
    timing: "8am to 4pm",
    price: 50,
    instructorName: "Charbel Doe",
    instructorLanguages: ["English", "French"],
  },
  {
    id: "5",
    title: "Mountain Hike",
    timing: "9am to 5pm",
    price: 70,
    instructorName: "Jane Smith",
    instructorLanguages: ["Spanish", "English"],
  },
  {
    id: "6",
    title: "Surfing Lessons",
    timing: "10am to 6pm",
    price: 90,
    instructorName: "John Doe",
    instructorLanguages: ["English"],
  },
];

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

const BookingList = () => {
  const { addSession, isBookingSelected, getSelectedTiming, bookingType } =
    useBooking();
  const { user } = useUser();

  // Select the CardComponent using bracket notation
  const CardComponent =
    user?.role &&
    user.role !== "coach" &&
    CardComponentMap[user.role][bookingType];

  return (
    <FlatList
      data={bookings}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => {
        if (!CardComponent) return null;
        return (
          <CardComponent
            booking={item}
            isSelected={isBookingSelected(item.id)}
            selectedTiming={getSelectedTiming(item.id)}
            // @ts-ignore
            onSelectTiming={(timing, price) => addSession(item, timing, price)}
          />
        );
      }}
    />
  );
};

export default BookingList;
