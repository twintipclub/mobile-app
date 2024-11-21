import React from "react";
import { Text, View } from "react-native";
import { useUser } from "@/store/user-context";

const StatItem = ({ label, value }: { label: string; value: string }) => (
  <View className="flex flex-1 items-center px-3">
    <Text className="mb-2 text-sm font-roboto-400 font-normal leading-[24px] tracking-tight text-[#34303d]">
      {label}
    </Text>
    <Text className="text-[32px] font-roboto-700 font-bold leading-10 text-[#34303d]">
      {value}
    </Text>
  </View>
);

const Divider = () => <View className="h-12 w-px bg-[#cccccc]" />;

const UserStats = () => {
  const { userRole } = useUser();

  return (
    <View className="flex-row items-center gap-1 px-4">
      {userRole === "teacher" ? (
        <StatItem label="Rating" value="4.0" />
      ) : (
        <StatItem label="Level" value="5" />
      )}
      <Divider />
      {userRole === "teacher" ? (
        <StatItem label="Expertise" value="Alpine" />
      ) : (
        <StatItem label="Ski Sessions" value="110" />
      )}
      <Divider />
      {userRole === "teacher" ? (
        <StatItem label="Classes given" value="50" />
      ) : (
        <StatItem label="Average Session" value="4:35" />
      )}
    </View>
  );
};

export default UserStats;
