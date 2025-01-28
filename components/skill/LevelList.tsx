import React from "react";
import { FlatList, ListRenderItem, View } from "react-native";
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

  const renderItem: ListRenderItem<Level> = ({ item, index }) => (
    <LevelItem
      level={item.rank}
      progress={item.levelProgress}
      onSwitchPress={handleSwitchPress(index)}
    />
  );

  const ItemSeparator = () => <Divider className="mx-4" />;

  return (
    <View className={`mx-4 mb-28 mt-8 flex-1 rounded-xl bg-white`}>
      <FlatList
        data={levels}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        className="flex-1"
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => `${item.id}`}
      />
    </View>
  );
};

export default LevelList;
