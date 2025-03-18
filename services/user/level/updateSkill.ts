import { GetLevelsSkillsResponse } from "./GetLevelsSkillsResponse";
import { api } from "@/services/api";

export const updateSkill = async ({
  skillId,
  newProgressPercentage,
}: {
  skillId: string;
  newProgressPercentage: string;
}) => {
  // Call the API to verify the OTP
  const response = await api<GetLevelsSkillsResponse>(
    `/level-skills/${skillId}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        data: { progressPercentage: newProgressPercentage },
      }),
    },
  );

  return response;
};
