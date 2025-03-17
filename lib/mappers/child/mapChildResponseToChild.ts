import { GetChildrenResponse } from "@/services/child/GetChildrenResponse";

export const mapChildResponseToChild = (
  getChildrenResponse: GetChildrenResponse,
): Partial<ChildUser>[] => {
  try {
    const mappedData = getChildrenResponse.data.map((child) => ({
      id: child.id,
      role: "athlete",
      gender: child.attributes.gender,
      firstName: child.attributes.firstname,
      lastName: child.attributes.lastname,
      spokenLanguages:
        typeof child.attributes.spokenLanguages === "string"
          ? child.attributes.spokenLanguages
          : child.attributes.spokenLanguages.join(", "),
      school: child.attributes.school,
      avatar: {
        original: child.relationships.avatar?.attributes.avatar || "",
        thumbnail: child.relationships.avatar?.attributes.thumb || "",
      },
      statistics: {
        currentLevel: child.attributes.statistics.currentLevel,
        sessionsAttended: child.attributes.statistics.sessionsAttended,
        avgSessionDuration: child.attributes.statistics.avgSessionDuration,
      },
    }));
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = [
      {
        id: -1,
        role: "athlete",
        gender: "",
        firstName: "",
        lastName: "",
        spokenLanguages: "",
        school: "",
        avatar: null,
      },
    ];
    return mappedData;
  }
};
