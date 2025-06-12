import { TeacherCertificationsResponse } from "@/services/teacher/TeacherCertificationsResponse";

export interface TeacherCertificate {
  title: string;
  organization: string;
  date: string;
  status: string;
}

export const mapTeacherCertificatesResponseToCertificates = (
  teacherCertificatesResponse: TeacherCertificationsResponse,
): TeacherCertificate[] => {
  const mappedData = teacherCertificatesResponse.data.map((item) => {
    return {
      title: item.attributes.name,
      organization: item.attributes.issuer,
      date: item.attributes.issuedAt,
      status: item.attributes.isValidated ? "verified" : "pending-review",
    };
  });
  return mappedData;
};
