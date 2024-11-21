export interface DayInfo {
  date: Date;
  dayNumber: number;
  dayName: string;
}

export interface DayButtonProps {
  dayInfo: DayInfo;
  index: number;
  isSelected: boolean;
  onPress: (index: number) => void;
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
