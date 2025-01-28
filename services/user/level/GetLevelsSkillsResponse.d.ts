import { Skill } from "./Skill";

export interface GetLevelsSkillsResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      name: string;
      levelRank: number;
    };
    relationships: {
      skills: Skill[];
    };
  }[];
}
