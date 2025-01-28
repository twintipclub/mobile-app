import { Text, View } from "react-native";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import { GroupClass } from ".";
import {
  GroupsBlackIcon,
  GroupsIcon,
  PaymentsBlackIcon,
  PaymentsIcon,
  SocialLeaderboardBlackIcon,
  SocialLeaderboardIcon,
  TranslateBlackIcon,
  TranslateIcon,
} from "@/constants/icons";

interface Props {
  classData: GroupClass;
  onToggleRegister: () => void;
}

export default function GroupClassItem({ classData, onToggleRegister }: Props) {
  return (
    <View
      className={`rounded-xl p-4 gap-4 ${classData.isRegistered ? "bg-primary-300" : "bg-white"} transition-colors`}
    >
      <View className="gap-1">
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-bold font-roboto-700 tracking-wide">
            {classData.title}
          </Text>
          <Chip
            className={`${classData.isRegistered ? "opacity-100" : "opacity-0"} transition-opacity bg-white`}
          >
            Registered
          </Chip>
        </View>
        <Text className="text-sm tracking-wide font-roboto-400">
          {classData.fromHour} to {classData.toHour}
        </Text>
      </View>

      <View className="gap-3">
        <View className="gap-4 flex-row">
          {classData.isRegistered ? (
            <SocialLeaderboardBlackIcon />
          ) : (
            <SocialLeaderboardIcon />
          )}
          <Text className="text-sm font-roboto-500 font-medium">
            Levels {classData.fromLevel} to {classData.toLevel}
          </Text>
        </View>
        <View className="gap-4 flex-row">
          {classData.isRegistered ? <GroupsBlackIcon /> : <GroupsIcon />}
          <Text className="text-sm font-roboto-500 font-medium">
            {classData.fromStudents} - {classData.toStudents} students
          </Text>
        </View>
        <View className="gap-4 flex-row">
          {classData.isRegistered ? <TranslateBlackIcon /> : <TranslateIcon />}
          <Text className="text-sm font-roboto-500 font-medium capitalize">
            Required: {classData.languages.join(" | ")}
          </Text>
        </View>
        <View className="gap-4 flex-row">
          {classData.isRegistered ? <PaymentsBlackIcon /> : <PaymentsIcon />}
          <Text className="text-sm font-roboto-500 font-medium">
            ${classData.payPerDay} / Day
          </Text>
        </View>
      </View>

      <View className="flex flex-row gap-2">
        <Button
          containerClassName={`${classData.isRegistered ? "bg-white" : "bg-[#F5F5F5]"} rounded-lg flex-1`}
          contentStyle={{ height: 40 }}
          onPress={onToggleRegister}
          roundness={0}
          textColor="#000"
          // buttonColor="#000"
        >
          <Text className="text-xs font-roboto-500 font-medium">
            {classData.isRegistered
              ? "Unregister"
              : "Register for this session"}
          </Text>
        </Button>
        {!classData.isRegistered && (
          <Button
            containerClassName="bg-[#F5F5F5]  rounded-lg flex-1"
            contentStyle={{ height: 40 }}
            onPress={onToggleRegister}
            roundness={0}
            textColor="#000"
            // buttonColor="#000"
          >
            <Text className="text-xs font-roboto-500 font-medium">
              Register for this season
            </Text>
          </Button>
        )}
      </View>
    </View>
  );
}
