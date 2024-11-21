import React from "react";
import { View } from "react-native";
import ScreenHeader from "@/components/common/ScreenHeader";
import LevelList from "@/components/skill/LevelList";
import LevelProgress from "@/components/skill/LevelProgress";
import SkillBottomSheet from "@/components/skill/SkillBottomSheet";
import { LevelProgressProvider } from "@/store/level-progress-context";

const Skills = () => {
  return (
    <LevelProgressProvider>
      <View className={"flex-1"}>
        <ScreenHeader href={"/user"} title={"Level Progress"} />
        <LevelProgress />
        <LevelList />
        <SkillBottomSheet />
      </View>
    </LevelProgressProvider>
  );
};

export default Skills;
