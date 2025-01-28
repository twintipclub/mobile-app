import { mapLevelsSkillsResponseToLevelsSkills } from "@/lib/mappers/user/mapLevelsSkillsResponseToLevelsSkills";
import { GetLevelsSkillsResponse } from "./GetLevelsSkillsResponse";
import { api } from "@/services/api";

export const getLevelsSkills = (userId: number) => async () => {
  const response = await api<GetLevelsSkillsResponse>(
    `/athletes/${userId}/levels`,
    {
      method: "GET",
    },
  );
  return mapLevelsSkillsResponseToLevelsSkills(response);
};
