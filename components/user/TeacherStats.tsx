import React from "react";
import { View } from "react-native";
import { StatItem } from "@/components/user/UserStats";

const Divider = () => <View className="h-12 w-px bg-[#cccccc]" />;

const TeacherStats = () => {
  return (
    <View className="flex-row items-center gap-1 px-4">
      <StatItem label="Rating" value="4.0" />
      <Divider />
      <StatItem label="Expertise" value="Alpine" />
      <Divider />
      <StatItem label="Classes given" value="50" />
    </View>
  );
};

export default TeacherStats;
