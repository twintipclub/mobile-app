import React from "react";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { FontAwesome } from "@expo/vector-icons";
import Progress from "@/components/common/Progress";
import { useUser } from "@/store/user-context";
import { ShareIcon, SkiingIcon } from "@/constants/icons";

interface SkillItemProps {
  name: string;
  progress: number;
  className?: string;
}

const SkillItem: React.FC<SkillItemProps> = ({
  name,
  progress,
  className = "",
}) => {
  const { user } = useUser();
  const isComplete = progress === 100;

  return (
    <View className={cn("flex items-center justify-start gap-3", className)}>
      <View className={`w-full`}>
        <Pressable
          onPress={() => {}}
          className={`flex flex-row items-center justify-start gap-4`}
        >
          <Text
            className={`flex-1 text-lg font-roboto-500 font-medium tracking-tight text-black`}
          >
            {name}
          </Text>
          <View className="flex flex-row items-center gap-2">
            {user?.role === "coach" && (
              <>
                {isComplete && (
                  <Link href="/demo-videos">
                    <SkiingIcon />
                  </Link>
                )}
                <FontAwesome name={"chevron-right"} />
              </>
            )}
            {user?.role === "athlete" && (
              <Pressable>
                <ShareIcon />
              </Pressable>
            )}
          </View>
        </Pressable>
      </View>
      <Progress
        value={progress}
        className="h-6 w-full bg-[#C4C4C444]"
        size="lg"
      >
        <Progress.FilledTrack value={progress} className="bg-primary-500" />
        <Text
          className={`ml-2 mt-1 text-[10px] font-roboto-500 font-medium tracking-tight text-white`}
        >
          {isComplete ? "Complete" : `${progress}%`}
        </Text>
      </Progress>
    </View>
  );
};

export default SkillItem;
