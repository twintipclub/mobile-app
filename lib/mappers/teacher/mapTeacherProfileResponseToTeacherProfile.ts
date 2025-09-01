import { TeacherProfileResponse } from "@/services/teacher/TeacherProfileResponse";

export interface TeacherStatsProps {
  id: number;
  firstName: string;
  lastName: string;
  role: string;
  spokenLanguages: string;
  statistics: {
    rating: number;
    expertise: string | number;
    classGiven: number;
  };
  avatar: string;
  certifications: {
    certificationName: string;
    certificationUrl: string;
  }[];
}

export const mapTeacherProfileResponseToTeacherProfile = (
  teacherProfileResponse: TeacherProfileResponse,
): TeacherStatsProps => {
  console.log(teacherProfileResponse);
  try {
    let fullName = teacherProfileResponse.data.attributes.name
      .trim()
      .split(" ");
    const fullCertificates =
      teacherProfileResponse.data.relationships.jobPosition.relationships.certifications.map(
        (el) => ({
          certificationName: el.attributes.name,
          certificationUrl: el.relationships.document.attributes.document_url,
        }),
      );
    const mappedData = {
      id: teacherProfileResponse.data.id,
      spokenLanguages:
        teacherProfileResponse.data.attributes.spokenLanguages.join(" | "),
      firstName: fullName[0] || "",
      lastName: fullName[1] || "",
      role: teacherProfileResponse.data.type,
      statistics: {
        rating: teacherProfileResponse.data.attributes.averageRating || 0,
        expertise:
          teacherProfileResponse.data.relationships.jobPosition.attributes
            .position || "-",
        classGiven: teacherProfileResponse.data.attributes.sessionsGiven || 0,
      },
      avatar: teacherProfileResponse.data.relationships.avatar.attributes.avatar || "",
      certifications: fullCertificates,
    };
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = {
      id: 0,
      firstName: "",
      lastName: "",
      role: "",
      spokenLanguages: "",
      statistics: {
        rating: 0,
        expertise: "-",
        classGiven: 0,
      },
      avatar: "",
      certifications: [],
    };
    return mappedData;
  }
};
