import { mapTeacherCertificatesResponseToCertificates } from "@/lib/mappers/teacher/mapTeacherCertificatesResponseToCertificates";
import { TeacherCertificationsResponse } from "./TeacherCertificationsResponse";
import { api } from "@/services/api";

export const getTeacherCertificates = async ({ id }: { id: number }) => {
  //   const response = await api<TeacherProfileResponse>(`/coaches/${id}/certifications`, {
  const response = await api<TeacherCertificationsResponse>(
    `/coaches/1/certifications`,
    {
      method: "GET",
    },
  );
  return mapTeacherCertificatesResponseToCertificates(response);
};
