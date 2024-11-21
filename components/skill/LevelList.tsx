import React from "react";
import { FlatList, ListRenderItem, View } from "react-native";
import Divider from "@/components/common/Divider";
import LevelItem from "@/components/skill/LevelItem";
import { useLevelProgress } from "@/store/level-progress-context";

interface Level {
  id: string | number;
  level: number;
  progress: number;
}
const LevelList = () => {
  const { levels, setCurrentLevel } = useLevelProgress();

  const handleSwitchPress = (levelId: string | number) => {
    setCurrentLevel(levelId);
  };

  const renderItem: ListRenderItem<Level> = ({ item }) => (
    <LevelItem
      level={item.level}
      progress={item.progress}
      onSwitchPress={() => handleSwitchPress(item.id)}
    />
  );

  const ItemSeparator = () => <Divider size={16} />;

  return (
    <View className={`mx-4 mb-28 mt-8 flex-1 rounded-xl bg-white p-4`}>
      <FlatList
        data={levels}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        className={`flex-1`}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default LevelList;
