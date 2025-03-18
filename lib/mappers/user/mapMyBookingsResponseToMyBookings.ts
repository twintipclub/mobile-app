import { ImageSourcePropType } from "react-native";
import { convertHoursTo12 } from "@/lib/convertHoursTo12";
import { MyBooking } from "@/components/booking/MyBookings/MyBookings";
import { BookingResponse } from "@/services/profile/BookingsResponse";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export type MyBookingsListProps = {
  listData: {
    date: string;
    data: MyBooking[];
  }[];
};

export const mapMyBookingsResponseToMyBookings = (
  bookings: BookingResponse,
): MyBookingsListProps => {
  const listData = bookings.data.map((booking) => {
    const bookingDate = booking.attributes.date;
    const client = booking.relationships.client;

    const schedules = booking.relationships.schedules.map((schedule) => {
      const slot = schedule.relationships.slot;
      const athletes = schedule.relationships.athletes;
      //TODO add coach Data
      const coach = {
        id: "",
        avatar: DummyProfileImage,
        firstName: "",
        lastName: "",
        languages: "",
      };

      const children = athletes.map((athlete) => ({
        id: athlete.id,
        avatar:
          (athlete.relationships.avatar as ImageSourcePropType) ||
          DummyProfileImage,
      }));

      const time = `${convertHoursTo12(slot.attributes.startTime)} to ${convertHoursTo12(slot.attributes.endTime)}`;

      return {
        id: schedule.id,
        class: slot.attributes.label || "",
        time: time,
        level: client.attributes.statistics.currentLevel || "",
        location: "",
        coach,
        children,
      };
    });

    return {
      date: bookingDate,
      data: schedules,
    };
  });

  return { listData };
};
