import { VerifyOTPResponse } from "@/services/@types/verifyOTPResponse";

export const mapVerifyOTPResponseToUserProfile = (
  verifyOTPResponse: VerifyOTPResponse,
) => {
  try {
    const mappedData: Partial<ParentUser | TeacherUser> = {
      token: verifyOTPResponse.data.relationships.token.attributes.token,
      phone:
        verifyOTPResponse.data.relationships.profile.attributes.phoneNumber ||
        "",
      email:
        verifyOTPResponse.data.relationships.profile.attributes.email || "",
      id: verifyOTPResponse.data.relationships.profile.id,
      role: verifyOTPResponse.data.type,
      roles: verifyOTPResponse.data.relationships.profile.attributes.roles,
      firstName:
        verifyOTPResponse.data.relationships.profile.attributes.firstname || "",
      lastName:
        verifyOTPResponse.data.relationships.profile.attributes.lastname || "",
      nationality:
        verifyOTPResponse.data.relationships.profile.attributes.nationality ||
        "",
      homeDistrict:
        verifyOTPResponse.data.relationships.profile.attributes.district || "",
      homeCity:
        verifyOTPResponse.data.relationships.profile.attributes.city || "",
      homeAddress:
        verifyOTPResponse.data.relationships.profile.attributes.address || "",
      avatar: {
        attributes: {
          avatar:
            verifyOTPResponse.data.relationships.profile.relationships.avatar
              ?.attributes.avatar || "",
          thumbnail:
            verifyOTPResponse.data.relationships.profile.relationships.avatar
              ?.attributes.thumb || "",
        },
      },
      statistics: {
        currentLevel:
          verifyOTPResponse.data.relationships.profile.attributes.statistics
            .currentLevel,
        sessionsAttended:
          verifyOTPResponse.data.relationships.profile.attributes.statistics
            .sessionsAttended,
        avgSessionDuration:
          verifyOTPResponse.data.relationships.profile.attributes.statistics
            .avgSessionDuration,
      },
    };
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData: Partial<User> = {
      token: "",
      phone: "",
      email: "",
      id: undefined,
      roles: [],
      firstName: "",
      lastName: "",
      nationality: "",
      homeDistrict: "",
      homeCity: "",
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
