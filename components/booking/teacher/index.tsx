import { useState } from "react";
import { View } from "react-native";
import ScreenContainer from "@/components/common/ScreenContainer";
import BookingCalendar from "../BookingCalendar/BookingCalendar";
import Footer from "./Footer";
import GroupClassesList from "./GroupClassesList";
import Header from "./Header";
import PrivateSessionsList from "./PrivateSessionsList";
import SessionsList from "./Sessions/SessionsList";

export type SessionType = "group-classes" | "private-sessions";

export default function TeacherBooking() {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [sessionType, setSessionType] = useState<SessionType>("group-classes");

  const handleSelectDay = (day: number) => {
    setSelectedDay(day);
  };

  const handleSessionTypeChanges = (value: SessionType) => {
    setSessionType(value);
  };

  return (
    <>
      <View className="gap-4 p-4 bg-white">
        <Header />
        <BookingCalendar
          selectedDay={selectedDay}
          onSelectDay={handleSelectDay}
        />
      </View>

      <ScreenContainer className="pt-4 gap-4 pb-2">
        <View className="flex-1">
          {sessionType === "group-classes" &&
            (selectedDay === 1 ? (
              <SessionsList isGroup />
            ) : (
              <GroupClassesList selectedDay={selectedDay} />
            ))}
          {sessionType === "private-sessions" && (
            <PrivateSessionsList selectedDay={selectedDay} />
          )}
        </View>
        <Footer
          sessionTypeChanges={sessionType}
          onSessionTypeChanges={handleSessionTypeChanges}
        />
      </ScreenContainer>
    </>
  );
}
