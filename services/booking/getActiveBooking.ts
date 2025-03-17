import { mapActiveBookingResponseToActiveBooking } from "@/lib/mappers/booking/mapActiveBookingResponseToActiveBooking";
import { api } from "../api";
import { ACtiveBookingAPIResponse } from "./ActiveBookingResponse";

export type ACtiveBookingResponse = {
  data: ACtiveBookingAPIResponse;
};
export const getACtiveBooking = async () => {
  const response = await api<ACtiveBookingResponse>("/booking", {
    method: "GET",
  });
  return mapActiveBookingResponseToActiveBooking(response);
};
