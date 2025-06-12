import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { convertTimeToAMOrPM } from "@/lib/convertTimeToAMOrPM";
import dayjs from "dayjs";
import { ScrollView } from "react-native-gesture-handler";
import ExpectedPayout from "@/components/booking/details/ExpectedPayout";
import Header from "@/components/booking/details/Header";
import ReviewStudents from "@/components/booking/details/ReviewStudents";
import StudentAttending from "@/components/booking/details/StudentAttending";
import Support from "@/components/booking/details/Support";
import SessionCard from "@/components/booking/teacher/Sessions/SessionCard";
import { SESSIONS } from "@/components/booking/teacher/Sessions/sessions";
import ScreenContainer from "@/components/common/ScreenContainer";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getSessionById } from "@/services/booking/getSessionById";
import { useApiQuery } from "@/hooks/useApiQuery";

export default function BookingDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isError, isLoading } = useApiQuery(
    ["session", id],
    getSessionById(id),
  );

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  if (!data || !data?.id) return <NoData text="No Session Found!" />;

  const date = dayjs(data.date);

  const isFutureSession = dayjs().isBefore(date);

  const session = {
    id: data.id.toString(),
    type: data.type,
    fromHour: convertTimeToAMOrPM(data.startTime),
    toHour: convertTimeToAMOrPM(data.endTime),
    meetingPoint: data.location,
    studentsNum: data.numberOfStudents,
    classType: data.classType,
    date: data.date,
  };

  console.log("Schedule Details:", data);
  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <Header title={isFutureSession ? "Tomorrow" : "Yesterday"} />

        {data ? (
          <SessionCard session={session} withoutAction withoutBadge />
        ) : (
          <View className="h-[165px] justify-center items-center bg-white rounded-xl">
            <Text className="text-center font-medium font-roboto-500 text-2xl">
              Session not found
            </Text>
          </View>
        )}
        {/* 
        {isFutureSession ? (
          <StudentAttending sessionId={id} studentNum={session?.studentsNum} />
        ) : (
          <ReviewStudents studentNum={session?.studentsNum} />
        )}

        <ExpectedPayout disabled={!!isFutureSession} />

        {!!isFutureSession && <Support />} */}

        <StudentAttending
          sessionId={id}
          studentNum={session?.studentsNum}
          scheduleStudents={data.students}
        />
        <ReviewStudents
          studentNum={session?.studentsNum}
          scheduleStudents={data.students}
        />
      </ScreenContainer>
    </ScrollView>
  );
}
