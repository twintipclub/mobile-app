import React, { Fragment, useEffect, useRef } from "react";
import { LayoutChangeEvent, ScrollView, Text, View } from "react-native";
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
  const scrollViewRef = useRef<ScrollView>(null);
  const dayRefs = useRef<Map<string, { x: number; width: number }>>(new Map());
  const scrollViewWidth = useRef<number>(0);

  // Store position of each day button when it's rendered
  const handleDayLayout = (dayKey: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    dayRefs.current.set(dayKey, { x, width });
  };

  // Store ScrollView width when it renders
  const handleScrollViewLayout = (event: LayoutChangeEvent) => {
    scrollViewWidth.current = event.nativeEvent.layout.width;
  };

  // Scroll to selected date whenever it changes
  useEffect(() => {
    const selectedDateKey = selectedDate.format("DD-MM-YYYY");
    const dayPosition = dayRefs.current.get(selectedDateKey);

    if (dayPosition && scrollViewRef.current) {
      // Calculate position to center the day in the scrollview
      const centerOffset = scrollViewWidth.current / 2;
      const dayCenter = dayPosition.x + dayPosition.width / 2;
      const scrollToX = Math.max(0, dayCenter - centerOffset);

      // Scroll to center the selected date
      scrollViewRef.current.scrollTo({
        x: scrollToX,
        animated: true,
      });
    }
  }, [selectedDate]);

  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={handleScrollViewLayout}
    >
      <View className="flex-1 flex-row items-center gap-2">
        {days.map((day, index) => {
          const dayKey = day.date.format("DD-MM-YYYY");
          return (
            <Fragment key={`${index}-${dayKey}`}>
              {index !== 0 &&
                days[index - 1].date.month() < day.date.month() && (
                  <Text className="text-center text-base font-roboto-700 font-bold text-black">
                    {day.date.format("MMM")}
                  </Text>
                )}
              <View onLayout={(event) => handleDayLayout(dayKey, event)}>
                <DayButton
                  dayInfo={day}
                  isSelected={selectedDate.isSame(day.date, "day")}
                  onPress={onDateSelect}
                />
              </View>
            </Fragment>
          );
        })}
      </View>
    </ScrollView>
  );
};
export default DaysList;
