import React, { Fragment } from "react";
import { ScrollView, Text, View } from "react-native";
import { Dayjs } from "dayjs";
import DayButton from "@/components/booking/BookingCalendar/DayButton";
import { DayInfo } from "@/components/booking/BookingCalendar/types";

interface DaysListProps {
  days: DayInfo[];
  selectedDate: Dayjs;
  onDateSelect: (date: Dayjs) => void;
}

const DaysList: React.FC<DaysListProps> = ({
  days,
  selectedDate,
  onDateSelect,
}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="flex-1 flex-row items-center gap-2">
        {days.map((day, index) => (
          <Fragment key={`${index}-${day.date.format("DD-MM-YYYY")}`}>
            {index !== 0 && days[index - 1].date.month() < day.date.month() && (
              <Text className="text-center text-base font-roboto-700 font-bold text-black">
                {day.date.format("MMM")}
              </Text>
            )}
            <DayButton
              dayInfo={day}
              isSelected={selectedDate.isSame(day.date, "day")}
              onPress={onDateSelect}
            />
          </Fragment>
        ))}
      </View>
    </ScrollView>
  );
};
export default DaysList;
