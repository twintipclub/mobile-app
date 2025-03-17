import React from "react";
import { Text, TouchableOpacity } from "react-native";
import dayjs from "dayjs";
import { DayButtonProps } from "@/components/booking/BookingCalendar/types";

const DayButton: React.FC<DayButtonProps> = ({
  dayInfo,
  isSelected,
  onPress,
}) => {
  const isToday = dayjs(dayInfo.date).isSame(dayjs(), "day");

  return (
    <TouchableOpacity
      onPress={() => onPress(dayInfo.date)}
      className={`min-w-[50px] h-[62px] items-center justify-center rounded-lg p-2 ${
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
