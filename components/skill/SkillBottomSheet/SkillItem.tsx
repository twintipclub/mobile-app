import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import Progress from "@/components/common/Progress";
import LinkItem from "@/components/home/LinkItem";

interface SkillItemProps {
  title: string;
  value: number;
  className?: string;
}

const SkillItem: React.FC<SkillItemProps> = ({
  title,
  value,
  className = "",
}) => {
  const isComplete = value === 100;

  return (
    <View className={cn("flex items-center justify-start gap-3", className)}>
      <LinkItem title={title} />
      <Progress value={value} className="h-6 w-full bg-white" size="lg">
        <Progress.FilledTrack value={value} className="bg-[#0471AF]" />
        <Text
          className={`ml-2 mt-1 text-[10px] font-roboto-500 font-medium tracking-tight text-white`}
        >
          {isComplete ? "Complete" : `${value}%`}
        </Text>
      </Progress>
    </View>
  );
};

export default SkillItem;
