import { mapBookableSlotsResponseToBookableSlots } from "@/lib/mappers/booking/mapBookableSlotsResponseToBookableSlots";
import { createQueryString } from "@/lib/updateTheQueryParams";
import { api } from "../api";
import { BookableAPIResponse } from "./BookableSlots";

export const getBookableSlots = async ({
  date,
  type,
  searchParam,
}: {
  type: string;
  date: string;
  searchParam: string;
}) => {
  const queryString = createQueryString({
    "filter[date]": date,
    "filter[type]": type,
    "filter[search]": searchParam,
  });

  const response = await api<BookableAPIResponse>(
    `/slots/bookable?${queryString}`,
    {
      method: "GET",
    },
  );

  return mapBookableSlotsResponseToBookableSlots(response);
};
