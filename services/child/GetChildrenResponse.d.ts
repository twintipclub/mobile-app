import { Avatar } from "@/services/@types/Avatar";

export interface GetChildrenResponse {
  data: {
    type: "athlete";
    id: number;
    attributes: {
      gender: string;
      firstname: string;
      lastname: string;
      spokenLanguages: string;
      school: string;
    };
    relationships: {
      avatar?: Avatar;
    };
  }[];
}
