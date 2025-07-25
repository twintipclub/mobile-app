// ActionButtons.js
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import dayjs from "dayjs";
import ActionButtons from "@/components/booking/class-summary/ActionButtons";
import ClassDetails from "@/components/booking/class-summary/ClassDetails";
import InstructorNote from "@/components/booking/class-summary/InstructorNote";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import InstructorProfile from "@/components/notifications/BookingConfirmationSheet/parts/InstructorProfile";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getSessionById } from "@/services/booking/getSessionById";
import { useApiQuery } from "@/hooks/useApiQuery";

const ClassSummaryScreen = () => {
  const { scheduleId } = useLocalSearchParams<{ scheduleId: string }>();
  const { data, isError, isLoading } = useApiQuery(
    ["session", scheduleId],
    getSessionById(scheduleId),
  );

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  if (!data || !data?.id) return <NoData text="No Session Found!" />;

  const date = dayjs(data.date);
  const startTime = dayjs(data.date)
    .set("hour", Number(data.startTime.split(":")[0]))
    .set("minute", Number(data.startTime.split(":")[1]));
  const endTime = dayjs(data.date)
    .set("hour", Number(data.endTime.split(":")[0]))
    .set("minute", Number(data.endTime.split(":")[1]));

  const isFutureSession = dayjs().isBefore(date);

  const instructor = {
    name: data.coach.name,
    specialty: data.classType,
    avatarUrl: data.coach.avatar ?? "",
    languages: data.coach.languages,
    certifications: ["Certified Instructor"],
  };

  return (
    <>
      <ScreenHeader href="/profile/my-bookings" title="Class Summary" />
      <ScrollView className="p-4">
        <ActionButtons
          scheduleId={scheduleId}
          isFutureSession={isFutureSession}
        />
        <Divider size={32} />
        <ClassDetails
          sessionType={data.type}
          date={date}
          startTime={startTime}
          endTime={endTime}
          location={data.location}
          bookingNumber={data.bookingNumber}
          lessonNumber={data.scheduleNumber}
        />
        <Divider size={32} />
        <InstructorNote note={data.note || ""} />
        <Divider size={32} />
        <InstructorProfile instructor={instructor} />
        <View className="my-4" />
      </ScrollView>
    </>
  );
};

export default ClassSummaryScreen;
