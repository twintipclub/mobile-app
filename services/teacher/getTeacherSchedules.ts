import { mapTeacherSchedulesResponseToTeacherSchedules } from "@/lib/mappers/teacher/mapTeacherSchedulesResponseToTeacherSchedules";
import { api } from "../api";
import { TeacherSchedulesResponse } from "./TeacherSchedulesResponse";

export const getTeacherSchedules = async ({ id }: { id: number | string }) => {
  const response = await api<TeacherSchedulesResponse>(
    `/coaches/${id}/schedules`,
    {
      method: "GET",
    },
  );
  return mapTeacherSchedulesResponseToTeacherSchedules(response);
};
