import React from "react";
import { Text } from "react-native";
import Progress from "@/components/common/Progress";

const ProgressSection: React.FC<{
  progress: number;
  pointsLeft: number;
  level: number;
}> = ({ progress, pointsLeft, level }) => {
  return (
    <>
      <Progress value={progress} className="h-3 w-full bg-white" size="sm">
        <Progress.FilledTrack value={progress} className="bg-primary-500" />
      </Progress>
      <Text className="mt-2 text-lg font-roboto-400 text-white">
        You're{" "}
        <Text className="font-bold font-roboto-700">{pointsLeft} Pts</Text> away
        from level {level}
      </Text>
    </>
  );
};

export default ProgressSection;
