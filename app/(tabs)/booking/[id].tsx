import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import ExpectedPayout from "@/components/booking/details/ExpectedPayout";
import Header from "@/components/booking/details/Header";
import ReviewStudents from "@/components/booking/details/ReviewStudents";
import StudentAttending from "@/components/booking/details/StudentAttending";
import Support from "@/components/booking/details/Support";
import SessionCard from "@/components/booking/teacher/Sessions/SessionCard";
import { SESSIONS } from "@/components/booking/teacher/Sessions/sessions";
import ScreenContainer from "@/components/common/ScreenContainer";

export default function BookingDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = SESSIONS.find((session) => session.id === id);
  const isTomorrow = parseInt(id) % 2;

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <Header title={isTomorrow ? "Tomorrow" : "Yesterday"} />

        {session ? (
          <SessionCard session={session} withoutAction withoutBadge />
        ) : (
          <View className="h-[165px] justify-center items-center bg-white rounded-xl">
            <Text className="text-center font-medium font-roboto-500 text-2xl">
              Session not found
            </Text>
          </View>
        )}

        {isTomorrow ? (
          <StudentAttending sessionId={id} studentNum={session?.studentsNum} />
        ) : (
          <ReviewStudents studentNum={session?.studentsNum} />
        )}

        <ExpectedPayout disabled={!!isTomorrow} />

        {!!isTomorrow && <Support />}
      </ScreenContainer>
    </ScrollView>
  );
}
