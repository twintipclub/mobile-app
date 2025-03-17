import React from "react";
import { ScrollView, View } from "react-native";
import ScreenHeader from "@/components/common/ScreenHeader";
import LevelList from "@/components/skill/LevelList";
import LevelProgress from "@/components/skill/LevelProgress";
import SkillBottomSheet from "@/components/skill/SkillBottomSheet";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getLevelsSkills } from "@/services/user/level/getLevelsSkills";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";

const Skills = () => {
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(
    ["levels-skills"],
    getLevelsSkills(2), // FIXME: user?.id as number instead of fixed 2
  );
  const [currentLevelIndex, setCurrentLevelIndex] = React.useState<number>(0);

  const handleCurrentLevelIndexChange = (level: number) => {
    setCurrentLevelIndex(level);
  };

  if (isLoading) return <Loading />;

  if (isError) return <Error />;

  if (!data || data.length === 0) return <NoData text="No Levels Found!" />;

  const currentLevel = data[currentLevelIndex];

  return (
    <>
      <ScrollView className="flex-1">
        <ScreenHeader href=".." title="Level Progress" />
        <LevelProgress currentLevel={currentLevel} />
        <LevelList
          levels={data}
          onCurrentLevelIndexChange={handleCurrentLevelIndexChange}
        />
      </ScrollView>
      <SkillBottomSheet
        skills={currentLevel.skills}
        completedSkillsCount={currentLevel.completedSkillsCount}
      />
    </>
  );
};

export default Skills;
