import NoSessions from "@/components/booking/NoSessions";
import SessionsList from "../Sessions/SessionsList";

interface Props {
  selectedDay: number;
}

export default function PrivateSessionsList({ selectedDay }: Props) {
  return selectedDay === 0 ? <SessionsList /> : <NoSessions isPrivateSession />;
}
