import { mapTeacherProfileResponseToTeacherProfile } from "@/lib/mappers/teacher/mapTeacherProfileResponseToTeacherProfile";
import { TeacherProfileResponse } from "./TeacherProfileResponse";
import { api } from "@/services/api";

export const getTeacherProfile = async ({ id }: { id: number | string }) => {
  const response = await api<TeacherProfileResponse>(`/coaches/${id}`, {
    method: "GET",
  });

  return mapTeacherProfileResponseToTeacherProfile(response);
};
