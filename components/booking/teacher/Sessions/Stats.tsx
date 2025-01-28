import { Text, View } from "react-native";
import { BadgeIcon, DownhillSkiingIcon, LandScapIcon } from "@/constants/icons";

interface Props {
  meetingPoint: string;
  studentsNum: number;
  classType: string;
}

const VDivider = () => <View className="w-px h-8 bg-[#CCCCCC]" />;

export default function Stats({ meetingPoint, studentsNum, classType }: Props) {
  return (
    <View className="flex-row gap-4 items-center w-full">
      <View className="gap-1 items-center grow">
        <LandScapIcon />
        <Text className="text-xs tracking-wide font-roboto-400">
          Meeting Point
        </Text>
        <Text className="text-lg font-bold font-roboto-700 ">
          {meetingPoint}
        </Text>
      </View>

      <VDivider />

      <View className="gap-1 items-center grow">
        <BadgeIcon />
        <Text className="text-xs tracking-wide font-roboto-400">
          No. Students
        </Text>
        <Text className="text-lg font-bold font-roboto-700 ">
          {studentsNum}
        </Text>
      </View>

      <VDivider />

      <View className="gap-1 items-center grow">
        <DownhillSkiingIcon />
        <Text className="text-xs tracking-wide font-roboto-400">Class</Text>
        <Text className="text-lg font-bold font-roboto-700 ">{classType}</Text>
      </View>
    </View>
  );
}
