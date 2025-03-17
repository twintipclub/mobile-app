import { ProfileResponse } from "@/services/profile/ProfileResponse";

export const mapProfileResponseToUserProfile = (
  profileResponse: ProfileResponse,
): Partial<User> => {
  console.log(profileResponse);
  try {
    const mappedData = {
      phone: profileResponse.data.attributes.phoneNumber,
      email: profileResponse.data.attributes.email,
      id: profileResponse.data.id,
      role: "user",
      firstName: profileResponse.data.attributes.firstname || "",
      lastName: profileResponse.data.attributes.lastname || "",
      nationality: profileResponse.data.attributes.nationality || "",
      homeDistrict: profileResponse.data.attributes.district || "",
      homeCity: profileResponse.data.attributes.city || "",
      spokenLanguages:
        typeof profileResponse.data.attributes.spokenLanguages === "string"
          ? profileResponse.data.attributes.spokenLanguages
          : profileResponse.data.attributes.spokenLanguages?.join(", "),
      homeAddress: profileResponse.data.attributes.address || "",
      avatar: {
        original:
          profileResponse.data.relationships.avatar?.attributes.avatar || "",
        thumbnail:
          profileResponse.data.relationships.avatar?.attributes.thumb || "",
      },
      statistics: {
        currentLevel: profileResponse.data.attributes.statistics.currentLevel,
        sessionsAttended:
          profileResponse.data.attributes.statistics.sessionsAttended,
        avgSessionDuration:
          profileResponse.data.attributes.statistics.avgSessionDuration,
      },
    };
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = {
      phone: "",
      email: "",
      id: undefined,
      role: undefined,
      firstName: "",
      lastName: "",
      nationality: "",
      homeDistrict: "",
      homeCity: "",
      spokenLanguages: "",
      homeAddress: "",
      avatar: null,
      statistics: {
        currentLevel: 1,
        sessionsAttended: 0,
        avgSessionDuration: "-",
      },
    };
    return mappedData;
  }
};
