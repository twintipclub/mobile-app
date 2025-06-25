import { ImageSourcePropType } from "react-native";
import { convertHoursTo12 } from "@/lib/convertHoursTo12";
import { getAvatarImage } from "@/lib/getAvatarImage";
import {
  MyBooking,
  MyBookingDataResponse,
} from "@/components/booking/MyBookings/MyBookings";
import { BookingResponse } from "@/services/profile/BookingsResponse";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export type MyBookingsListProps = {
  listData: {
    date: string;
    data: MyBooking[];
  }[];
};

export const mapMyBookingsResponseToMyBookings = (
  bookings: MyBookingDataResponse,
): MyBookingsListProps => {
if (!bookings || !bookings.data) {
    return { listData: [] };
  }
  
  const listData = bookings.data
    .filter((booking) => booking.attributes.status === "fulfilled")
    .map((booking) => {
      const bookingDate = booking.attributes.date;
      const client = booking.relationships.client;

      const schedules = booking.relationships.schedules.map((schedule) => {
        const slot = schedule.relationships.slot;
        const athletes = schedule.relationships.athletes;
        //TODO add coach Data
        const coach = {
          id: "",
          avatar: DummyProfileImage,
          //TODO add the real data of coach and location of slot
          firstName: "Instructor",
          lastName: "Name",
          languages: "FR",
        };

        const children = athletes.map((athlete) => ({
          id: athlete.id,
          avatar: athlete.relationships.avatar,
        }));

        const time = `${convertHoursTo12(slot.attributes.startTime)} to ${convertHoursTo12(slot.attributes.endTime)}`;

        return {
          id: schedule.id,
          class: slot.attributes.type,
          time: time,
          label: slot.attributes.label,
          level: client.attributes.statistics.currentLevel || "",
          location: "Location OF Slot",
          coach,
          children,
        };
      });

      return {
        date: bookingDate,
        data: schedules,
      };
    });
 return { listData: listData || [] };
};
