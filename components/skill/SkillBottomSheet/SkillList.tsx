import React from "react";
import { FlatList, ListRenderItem } from "react-native";
import { cn } from "@/lib/cn";
import { Skill } from "@/lib/mappers/user/mapLevelsSkillsResponseToLevelsSkills";
import Divider from "@/components/common/Divider";
import SkillItem from "@/components/skill/SkillBottomSheet/SkillItem";

interface SkillsProps {
  data: Skill[];
  className?: string;
}

export const SkillList: React.FC<SkillsProps> = ({ data, className = "" }) => {
  const renderItem: ListRenderItem<Skill> = ({ item }) => (
    <SkillItem name={item.name} progress={item.progress} />
  );

  const ItemSeparator = () => <Divider size={16} />;

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ItemSeparatorComponent={ItemSeparator}
      className={cn("flex-1", className)}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
    />
  );
};

export default SkillList;
