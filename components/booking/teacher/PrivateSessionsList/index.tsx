import { Dayjs } from "dayjs";
import NoSessions from "@/components/booking/NoSessions";
import SessionsList from "@/components/booking/teacher/Sessions/SessionsList";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import { getTeacherSchedules } from "@/services/teacher/getTeacherSchedules";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";

interface Props {
  selectedDate: Dayjs;
}

export default function PrivateSessionsList({ selectedDate }: Props) {
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(["teacher-Schedules"], () =>
    getTeacherSchedules({ id: 1 }),
  );

  if (isLoading) return <Loading />;

  if (isError) return <Error />;

  // if (!data || data.length === 0) return <NoSessions />;

  const filterDate = selectedDate.format("YYYY-MM-DD");

  const filteredGPrivateSchedules = data.filter(
    (schedule) =>
      schedule.classType === "private" && schedule.date === filterDate,
  );
  return filteredGPrivateSchedules.length > 0 ? (
    <SessionsList sessions={filteredGPrivateSchedules} />
  ) : (
    <NoSessions />
  );
}
