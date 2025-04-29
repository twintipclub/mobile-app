import { mapActiveBookingResponseToActiveBooking } from "@/lib/mappers/booking/mapActiveBookingResponseToActiveBooking";
import { api } from "../api";
import { ActiveBookingResponse } from "./ActiveBookingResponse";

export const getACtiveBooking = async () => {
  const response = await api<ActiveBookingResponse>("/booking", {
    method: "GET",
  });

  return mapActiveBookingResponseToActiveBooking(response);
};
