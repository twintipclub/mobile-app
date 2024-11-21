import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { DayButtonProps } from "@/components/booking/BookingCalendar/types";

const DayButton: React.FC<DayButtonProps> = ({
  dayInfo,
  index,
  isSelected,
  onPress,
}) => {
  const isToday = index === 0;

  return (
    <TouchableOpacity
      key={index}
      onPress={() => onPress(index)}
      className={`min-w-[40px] items-center justify-center rounded-lg p-2 ${
        isSelected ? "bg-[#a5d4ef]" : ""
      }`}
    >
      <Text className="text-center text-base font-roboto-700 font-bold text-black">
        {isToday ? "Today" : dayInfo.dayNumber}
      </Text>
      {!isToday && (
        <Text className="text-center text-base font-roboto-700 font-bold text-black">
          {dayInfo.dayName}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default DayButton;
