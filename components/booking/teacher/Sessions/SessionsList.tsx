import { FlatList } from "react-native";
import SessionCard, { Session } from "./SessionCard";

interface Props {
  sessions: Session[];
}

export default function SessionsList({ sessions }: Props) {
  return (
    <FlatList
      data={sessions}
      renderItem={({ item }) => <SessionCard session={item} />}
      contentContainerStyle={{ gap: 16 }}
    />
  );
}
