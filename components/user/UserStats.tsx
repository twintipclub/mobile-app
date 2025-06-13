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
    <Text className="mb-2 text-sm font-roboto-400 text-center font-normal leading-[24px] tracking-tight text-[#34303d]">
      {label}
    </Text>
    <Text className="text-[28px] font-roboto-700 text-center font-bold leading-10 text-[#34303d]">
      {value}
    </Text>
  </View>
);

const Divider = () => <View className="h-12 w-px bg-[#cccccc]" />;

export type UserStatsProps = {
  statistics?:
    | {
        rating: number;
        expertise: string | string;
        classGiven: number;
        role: string;
      }
    | {
        currentLevel: number | string;
        sessionsAttended: number;
        avgSessionDuration: string;
        role: string;
      };
};

const UserStats = ({ statistics }: UserStatsProps) => {
  const { user } = useUser();

  if (!statistics) return null;

  return (
    <View className="flex-row items-center gap-1 px-4">
      {statistics.role === "coach" ? (
        <StatItem label="Rating" value={statistics.statistics?.rating} />
      ) : (
        <StatItem
          label="Level"
          value={statistics.statistics?.currentLevel || 0}
        />
      )}
      <Divider />
      {statistics.role === "coach" ? (
        <StatItem label="Expertise" value={statistics.statistics?.expertise} />
      ) : (
        <StatItem
          label="Ski Sessions"
          value={statistics.statistics?.sessionsAttended || 0}
        />
      )}
      <Divider />
      {statistics.role === "coach" ? (
        <StatItem
          label="Classes given"
          value={statistics.statistics?.classGiven}
        />
      ) : (
        <StatItem
          label="Average Session"
          value={statistics.statistics?.avgSessionDuration || "-"}
        />
      )}
    </View>
  );
};

export default UserStats;
