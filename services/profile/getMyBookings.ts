import { mapMyBookingsResponseToMyBookings } from "@/lib/mappers/user/mapMyBookingsResponseToMyBookings";
import { BookingResponse } from "./BookingsResponse";
import { api } from "@/services/api";

export const getMyBookings = async () => {
  const response = await api<BookingResponse>(`/me/bookings`, {
    method: "GET",
  });
  return mapMyBookingsResponseToMyBookings(response);
};
