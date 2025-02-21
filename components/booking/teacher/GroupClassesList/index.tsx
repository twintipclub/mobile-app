import NoSessions from "@/components/booking/NoSessions";
import SessionsList from "@/components/booking/teacher/Sessions/SessionsList";
import { SESSIONS } from "@/components/booking/teacher/Sessions/sessions";

interface Props {
  selectedDay: number;
}

export default function GroupSessionsList({ selectedDay }: Props) {
  return selectedDay === 0 ? (
    <SessionsList sessions={SESSIONS.slice(0, 4)} />
  ) : (
    <NoSessions />
  );
}
