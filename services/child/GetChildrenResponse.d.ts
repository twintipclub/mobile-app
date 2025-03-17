import { Avatar } from "@/services/@types/Avatar";

export interface GetChildrenResponse {
  data: {
    type: "athlete";
    id: number;
    attributes: {
      gender: string;
      firstname: string;
      lastname: string;
      spokenLanguages: string[] | string;
      school: string;
      statistics: {
        currentLevel: string | number;
        sessionsAttended: number;
        avgSessionDuration: string;
      };
    };
    relationships: {
      avatar?: Avatar;
    };
  }[];
}
