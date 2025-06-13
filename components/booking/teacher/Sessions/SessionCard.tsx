import { router } from "expo-router";
import { Text, View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import Chip from "@/components/ui/Chip";
import Stats from "./Stats";
import { CalendarIcon } from "@/constants/icons";

export interface Session {
  id: string;
  type: string;
  fromHour: string;
  toHour: string;
  meetingPoint: string;
  studentsNum: number;
  classType: string;
  date?: string;
}

interface Props {
  session: Session;
  withoutAction?: boolean;
  withoutBadge?: boolean;
}

export default function SessionCard({
  session,
  withoutAction,
  withoutBadge,
}: Props) {
  const handleViewBooking = () => {
    router.push({
      pathname: "/booking/[id]", 
      params: { id: session.id },
    });
  };

  return (
    <View className="gap-4 p-4 bg-white rounded-xl">
      {!withoutBadge && (
        <View className="items-start">
          <Chip className="capitalize">{session.type}</Chip>
        </View>
      )}

      <View className="flex-row items-center gap-4">
        <Text className="text-[28px] font-bold font-roboto-700 tracking-wide">
          {session.fromHour}
        </Text>
        <Divider className="grow" />
        <Text className="text-[28px] font-bold font-roboto-700 tracking-wide">
          {session.toHour}
        </Text>
      </View>

      <Divider />

      <Stats
        meetingPoint={session.meetingPoint}
        studentsNum={session.studentsNum}
        classType={session.classType.split(" ")[0]}
      />

      {!withoutAction && (
        <>
          <Divider />

          <ArrowPressable
            text="View Booking"
            Icon={<CalendarIcon />}
            onPress={handleViewBooking}
            className="p-0"
          />
        </>
      )}
    </View>
  );
}
