import { mapBookableSearchSlotsResponseToBookableSlots } from "@/lib/mappers/booking/mapBookableSearchSlotsResponseToBookableSlots";
import { api } from "../api";
import { SearchSlotApiResponse } from "./BookableSlotsBySearch";

export const getBookableSlotsBySearch = async ({
  date,
  searchParam,
}: {
  searchParam: string;
  date: string;
}) => {
  const response = await api<SearchSlotApiResponse>(
    `/slots/bookable?filter[date]=${date}&filter[search]=${searchParam}`,
    {
      method: "GET",
    },
  );
  // console.log(
  //   "Bookable search Slots Response",
  //   mapBookableSearchSlotsResponseToBookableSlots(response),
  // );
  return mapBookableSearchSlotsResponseToBookableSlots(response);
};
