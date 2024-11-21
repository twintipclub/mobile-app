import { useMemo } from "react";
import { DayInfo } from "@/components/booking/BookingCalendar/types";

export const useCalendarDays = () => {
  return useMemo(() => {
    const today = new Date();
    const nextDays: DayInfo[] = [];

    let currentDate = new Date(today);
    while (nextDays.length < 6) {
      nextDays.push({
        date: new Date(currentDate),
        dayNumber: currentDate.getDate(),
        dayName: currentDate
          .toLocaleDateString("en-US", { weekday: "short" })
          .charAt(0),
      });
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return nextDays;
  }, []);
};
