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

export default function GroupSessionsList({ selectedDate }: Props) {
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(["teacher-Schedules"], () =>
    //TODO put the real user id
    getTeacherSchedules({ id: 1 }),
  );

  if (isLoading) return <Loading />;

  if (isError) return <Error />;

  // if (!data || data.length === 0) return <NoSessions />;

  const filterDate = selectedDate.format("YYYY-MM-DD");

  const filteredGroupSchedules = data.filter(
    (schedule) =>
      schedule.classType === "group" && schedule.date === filterDate,
  );
  return filteredGroupSchedules.length > 0 ? (
    <SessionsList sessions={filteredGroupSchedules} />
  ) : (
    <NoSessions />
  );
}
