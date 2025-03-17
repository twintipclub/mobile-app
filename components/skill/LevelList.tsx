import { Fragment } from "react";
import { View } from "react-native";
import { Level } from "@/lib/mappers/user/mapLevelsSkillsResponseToLevelsSkills";
import Divider from "@/components/common/Divider";
import LevelItem from "@/components/skill/LevelItem";

interface LevelListProps {
  levels: Level[];
  onCurrentLevelIndexChange: (level: number) => void;
}

const LevelList = ({ levels, onCurrentLevelIndexChange }: LevelListProps) => {
  const handleSwitchPress = (levelIndex: number) => () => {
    onCurrentLevelIndexChange(levelIndex);
  };

  return (
    <View
      className={`mx-4 mb-28 mt-8 flex-1 rounded-xl bg-white p-5 flex gap-4`}
    >
      {levels.map((level, index) => (
        <Fragment key={level.id}>
          <LevelItem
            level={level.rank}
            progress={level.levelProgress}
            onSwitchPress={handleSwitchPress(index)}
          />
          {levels.length - 1 !== index && <Divider />}
        </Fragment>
      ))}
    </View>
  );
};

export default LevelList;
