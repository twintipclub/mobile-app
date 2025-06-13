export const mapProfileResponseToUserProfile = (
  profileResponse: MeResponse,
): Partial<User> => {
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
      spokenLanguages: profileResponse.data.attributes.spokenLanguages,
      homeAddress: profileResponse.data.attributes.address || "",
      avatar: profileResponse.data.relationships.avatar,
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
