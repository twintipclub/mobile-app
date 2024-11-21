import React from "react";
import { FlatList } from "react-native";
import BookingCard from "@/components/booking/BookingCard/BookingCard";

const bookings = [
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
  // Add more bookings as needed
];

const BookingList = () => {
  return (
    <FlatList
      data={bookings}
      keyExtractor={(item) => item.id}
      contentContainerClassName={`p-4`}
      renderItem={({ item }) => (
        <BookingCard
          title={item.title}
          timing={item.timing}
          price={item.price}
          instructorName={item.instructorName}
          instructorLanguages={item.instructorLanguages}
          onSelectTiming={(selectedTiming: string) => {
            console.log(`Selected ${selectedTiming} for ${item.title}`);
          }}
        />
      )}
    />
  );
};

export default BookingList;
