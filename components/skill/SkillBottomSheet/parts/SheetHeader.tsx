import { Text, View } from "react-native";

interface SheetHeaderProps {
  completedSkillsCount: number;
  skillsCount: number;
}

const SheetHeader = ({
  completedSkillsCount,
  skillsCount,
}: SheetHeaderProps) => {
  return (
    <View className={`mb-9 flex flex-row items-center justify-between`}>
      <Text className="text-lg font-roboto-700 font-bold">Skills</Text>
      <Text className="text-lg font-roboto-700 font-bold">
        {completedSkillsCount}/{skillsCount}
      </Text>
    </View>
  );
};

export default SheetHeader;
