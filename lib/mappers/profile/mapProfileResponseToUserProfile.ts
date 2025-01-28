import { ProfileResponse } from "@/services/profile/ProfileResponse";

export const mapProfileResponseToUserProfile = (
  profileResponse: ProfileResponse,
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
      homeAddress: profileResponse.data.attributes.address || "",
      avatar: {
        original:
          profileResponse.data.relationships.avatar?.attributes.avatar || "",
        thumbnail:
          profileResponse.data.relationships.avatar?.attributes.thumb || "",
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
      homeAddress: "",
      avatar: null,
    };
    return mappedData;
  }
};
