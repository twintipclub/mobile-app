import { useMemo } from "react";
import dayjs from "dayjs";
import { DayInfo } from "@/components/booking/BookingCalendar/types";

const DAYS_NUM = 30;

export const useCalendarDays = () => {
  return useMemo(() => {
    const today = dayjs();
    const nextDays: DayInfo[] = [];

    let currentDate = today;
    while (nextDays.length < DAYS_NUM) {
      nextDays.push({
        date: currentDate,
        dayNumber: currentDate.date(),
        dayName: currentDate.format("ddd").charAt(0),
      });
      currentDate = currentDate.add(1, "day");
    }

    return nextDays;
  }, []);
};
