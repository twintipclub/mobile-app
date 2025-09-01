import { mapMyBookingsResponseToMyBookings } from "@/lib/mappers/user/mapMyBookingsResponseToMyBookings";
import { BookingResponse } from "./BookingsResponse";
import { api } from "@/services/api";
import { MyBookingDataResponse } from "@/components/booking/MyBookings/MyBookings";

export const getMyBookings = async () => {
  const response = await api<MyBookingDataResponse>(`/me/bookings`, {
    method: "GET",
  });
  return mapMyBookingsResponseToMyBookings(response);
};


export const getMyBookingsUpdated = async () => {
  const response = await api<MyBookingDataResponse>(`/me/bookings`, {
    method: "GET",
  });
  // console.log("response of my Bookings", response);
  return (response);
};