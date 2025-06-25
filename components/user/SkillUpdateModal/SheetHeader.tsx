import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getLevelsSkills } from "@/services/user/level/getLevelsSkills";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { ArrowDownIcon } from "@/constants/icons";

type SheetHeaderProps = {
  currentLevel: number;
  handleCurrentLevelIndexChange: (newIndex: number) => void;
  studentId: number | string;
};
const SheetHeader = ({
  currentLevel,
  handleCurrentLevelIndexChange,
  studentId,
}: SheetHeaderProps) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  // const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(
    ["levels-skills", studentId.toString()],
    getLevelsSkills(Number(studentId)), // FIXME: user?.id as number instead of fixed 2
  );

  if (isLoading) return <Loading />;

  if (isError) return <Error />;

  // if (!data || data.length === 0) return <NoData text="No Skills Found!" />;

  const levels = data;

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const selectLevel = (level: number) => {
    handleCurrentLevelIndexChange(level);
    setIsDropdownVisible(false);
    queryClient.invalidateQueries({
      queryKey: ["levels-skills"],
    });
  };

  return (
    <View className="relative mb-8 z-10">
      <View className="flex flex-row items-center justify-between">
        <Text className="text-lg font-roboto-700">Skills Update</Text>
        <Pressable onPress={toggleDropdown}>
          <View className="flex flex-row items-center justify-start gap-1">
            <Text className="text-lg font-roboto-700">
              Level {currentLevel + 1}
            </Text>
            <ArrowDownIcon color="#000" />
          </View>
        </Pressable>
      </View>

      {isDropdownVisible && (
        <View className="absolute top-full right-0 mt-2 w-24 bg-white border border-gray-200 rounded-lg shadow-md">
          {levels.map((level) => (
            <Pressable
              key={level.id}
              onPress={() => selectLevel(level.rank - 1)}
              className="p-2 border-b border-gray-100 last:border-b-0"
            >
              <Text className="text-center text-lg font-roboto-500">
                Level {level.rank}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

export default SheetHeader;
