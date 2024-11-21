// @ts-nocheck
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from "react";
import { DatePickerModal } from "react-native-paper-dates";
import {
  CalendarModalHandle,
  DateRange,
} from "@/components/booking/BookingCalendar/types";

const CalendarModal = forwardRef<CalendarModalHandle>((_, ref) => {
  const [range, setRange] = useState<DateRange>({
    startDate: undefined,
    endDate: undefined,
  });

  const [open, setOpen] = useState(false);

  const onDismiss = useCallback(() => {
    setOpen(false);
  }, []);

  const onConfirm = useCallback(({ startDate, endDate }: DateRange) => {
    setOpen(false);
    setRange({ startDate, endDate });
  }, []);

  // Expose functions to parent component
  useImperativeHandle(ref, () => ({
    openModal: () => setOpen(true),
    closeModal: () => setOpen(false),
    getDateRange: () => range,
    setDateRange: (newRange: DateRange) => setRange(newRange),
  }));

  return (
    <DatePickerModal
      locale="en"
      mode="range"
      visible={open}
      onDismiss={onDismiss}
      startDate={range.startDate}
      endDate={range.endDate}
      onConfirm={onConfirm}
      startYear={2023}
      endYear={2024}
    />
  );
});

export default CalendarModal;
