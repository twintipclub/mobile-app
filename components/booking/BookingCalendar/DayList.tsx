import React from "react";
import { View } from "react-native";
import DayButton from "@/components/booking/BookingCalendar/DayButton";
import { DayInfo } from "@/components/booking/BookingCalendar/types";

interface DaysListProps {
  days: DayInfo[];
  selectedDay: number;
  onDaySelect: (index: number) => void;
}

const DaysList: React.FC<DaysListProps> = ({
  days,
  selectedDay,
  onDaySelect,
}) => {
  return (
    <View className="flex-1 flex-row justify-between">
      {days.map((day, index) => (
        <DayButton
          key={index}
          dayInfo={day}
          index={index}
          isSelected={selectedDay === index}
          onPress={onDaySelect}
        />
      ))}
    </View>
  );
};
export default DaysList;
