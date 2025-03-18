import { Dayjs } from "dayjs";

export interface DayInfo {
  date: Dayjs;
  dayNumber: number;
  dayName: string;
}

export interface DayButtonProps {
  dayInfo: DayInfo;
  isSelected: boolean;
  onPress: (date: Dayjs) => void;
}

export interface DateRange {
  startDate: Date | undefined;
  endDate: Date | undefined;
}

export interface CalendarModalHandle {
  openModal: () => void;
  closeModal: () => void;
  getDateRange: () => DateRange;
  setDateRange: (range: DateRange) => void;
}
