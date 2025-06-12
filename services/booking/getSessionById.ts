import { mapGetSessionByIdResponseToFullSessionData } from "@/lib/mappers/booking/mapGetSessionByIdResponseToFullSessionData";
import { GetSessionByIdResponse } from "./GetSessionByIdResponse";
import { api } from "@/services/api";

export const getSessionById = (id: number | string) => async () => {
  const response = await api<GetSessionByIdResponse>(`/schedules/${id}`, {
    method: "GET",
  });
  return mapGetSessionByIdResponseToFullSessionData(response);
};
