import { mapBookableSlotsResponseToBookableSlots } from "@/lib/mappers/booking/mapBookableSlotsResponseToBookableSlots";
import { api } from "../api";
import { BookableAPIResponse } from "./BookableSlots";

export const getBookableSlots = async ({
  date,
  type,
}: {
  type: string;
  date: string;
}) => {
  const response = await api<BookableAPIResponse>(
    `/slots/bookable?filter[date]=${date}&filter[type]=${type}`,
    {
      method: "GET",
    },
  );
  console.log("Bookable Slots Response", mapBookableSlotsResponseToBookableSlots(response));
  return mapBookableSlotsResponseToBookableSlots(response);
};
