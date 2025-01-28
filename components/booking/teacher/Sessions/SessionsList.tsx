import { FlatList } from "react-native";
import SessionCard from "./SessionCard";
import { SESSIONS } from "./sessions";

interface Props {
  // sessions: Session[];
  isGroup?: boolean; // TODO: Remove this prop after fetching the real data data
}

export default function SessionsList({ isGroup }: Props) {
  return (
    <FlatList
      data={isGroup ? SESSIONS.slice(0, 4) : SESSIONS.slice(4)}
      renderItem={({ item }) => <SessionCard session={item} />}
      contentContainerStyle={{ gap: 16 }}
    />
  );
}
