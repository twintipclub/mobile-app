import React from "react";
import { Text, View } from "react-native";
import { useUser } from "@/store/user-context";

export const StatItem = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <View className="flex flex-1 items-center px-3">
    <Text className="mb-2 text-sm font-roboto-400 font-normal leading-[24px] tracking-tight text-[#34303d]">
      {label}
    </Text>
    <Text className="text-[28px] font-roboto-700 font-bold leading-10 text-[#34303d]">
      {value}
    </Text>
  </View>
);

const Divider = () => <View className="h-12 w-px bg-[#cccccc]" />;

type UserStatsProps = {
  statistics: {
    currentLevel?: number;
    sessionsAttended?: number;
    avgSessionDuration?: string;
    rating?: number;
    expertise?: number;
    classGiven?: string;
  };
};

const UserStats = ({ statistics }: UserStatsProps) => {
  const { user } = useUser();

  return (
    <View className="flex-row items-center gap-1 px-4">
      {user?.role === "coach" ? (
        <StatItem label="Rating" value="4.0" />
      ) : (
        <StatItem label="Level" value={statistics?.currentLevel || 0} />
      )}
      <Divider />
      {user?.role === "coach" ? (
        <StatItem label="Expertise" value="Alpine" />
      ) : (
        <StatItem
          label="Ski Sessions"
          value={statistics?.sessionsAttended || 0}
        />
      )}
      <Divider />
      {user?.role === "coach" ? (
        <StatItem label="Classes given" value="50" />
      ) : (
        <StatItem
          label="Average Session"
          value={statistics?.avgSessionDuration || "-"}
        />
      )}
    </View>
  );
};

export default UserStats;
