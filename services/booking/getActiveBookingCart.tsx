import { api } from "../api";
import { ActiveBookingResponse } from "./ActiveBookingResponse";

export const getActiveBookingCart = async () => {
  const response = await api<ActiveBookingResponse>("/booking", {
    method: "GET",
  });

  return response;
};
