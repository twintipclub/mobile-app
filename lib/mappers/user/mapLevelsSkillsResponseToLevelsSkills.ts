import { GetLevelsSkillsResponse } from "@/services/user/level/GetLevelsSkillsResponse";

export interface Skill {
  id: number;
  name: string;
  progress: number;
}

export interface Level {
  id: number;
  name: string;
  rank: number;
  levelProgress: number;
  pointsToNextLevel: number;
  completedSkillsCount: number;
  skills: Skill[];
}

export const mapLevelsSkillsResponseToLevelsSkills = (
  getLevelsSkillsResponse: GetLevelsSkillsResponse,
): Level[] => {
  try {
    const mappedData = getLevelsSkillsResponse.data.map((item) => {
      const totalLevelSkillsPoints = item.relationships.skills.length * 100;
      let skillsTotalPoints = 0;
      let completedSkillsCount = 0;

      return {
        id: item.id,
        name: item.attributes.name,
        rank: item.attributes.levelRank,
        skills: item.relationships.skills.map((skill) => {
          skillsTotalPoints += skill.attributes.progressPercentage;
          skill.attributes.progressPercentage === 100 && completedSkillsCount++;

          return {
            id: skill.id,
            name: skill.attributes.name,
            progress: skill.attributes.progressPercentage,
          };
        }),
        levelProgress: Number(
          ((skillsTotalPoints / totalLevelSkillsPoints) * 100).toFixed(1),
        ),
        pointsToNextLevel: totalLevelSkillsPoints - skillsTotalPoints,
        completedSkillsCount,
      };
    });
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = [
      {
        id: -1,
        name: "access error",
        rank: -1,
        levelProgress: 0,
        pointsToNextLevel: 0,
        completedSkillsCount: 0,
        skills: [
          {
            id: -1,
            name: "access error",
            progress: 0,
          },
        ],
      },
    ];
    return mappedData;
  }
};
