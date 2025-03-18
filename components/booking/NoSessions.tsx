import { router } from "expo-router";
import { Text, View } from "react-native";
import ArrowPressable from "../common/ArrowPressable";
import { CalenderAddIcon, TaskCompletedIcon } from "@/constants/icons";

interface NoSessionsProps {
  showGoToAvailability?: boolean;
}

export default function NoSessions({
  showGoToAvailability = true,
}: NoSessionsProps) {
  const handleGoToAddAvailability = () =>
    router.push("/booking/availability/add");

  return (
    <View className="gap-[51px] flex-1 justify-center items-center">
      <View className="gap-6 justify-center items-center">
        <TaskCompletedIcon />
        <Text className="text-center text-[32px] font-bold font-roboto-700">
          No sessions
        </Text>
      </View>
      {showGoToAvailability && (
        <ArrowPressable
          text="Manage schedule"
          Icon={<CalenderAddIcon />}
          onPress={handleGoToAddAvailability}
          className="w-full"
        />
      )}
    </View>
  );
}
