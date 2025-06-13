import { convertTimeToAMOrPM } from "@/lib/convertTimeToAMOrPM";
import dayjs from "dayjs";
import { ActiveBookingResponse } from "@/services/booking/ActiveBookingResponse";

export type ACtiveBooking = {
  id: string | number;
  day: "Tomorrow" | "Today" | "Last Session" | "";
  startTime: string;
  endTime: string;
  meetPoint: string;
  instructor?: string;
  type: string;
  numberOfStudents?: string | number;
};

export const mapActiveBookingResponseToActiveBooking = (
  getActiveBookingResponseToActiveBooking: ActiveBookingResponse,
): ACtiveBooking[] => {
  try {
    const schedules =
      getActiveBookingResponseToActiveBooking.data.relationships.schedules;

    if (!schedules || schedules.length === 0) {
      console.log("No schedules found in the response");
      return [];
    } else {
      const sorted = schedules.sort((a, b) => {
        const aSlot = a.relationships.slot.attributes;
        const bSlot = b.relationships.slot.attributes;
        const aDateTime = dayjs(`${aSlot.date} ${aSlot.startTime}`);
        const bDateTime = dayjs(`${bSlot.date} ${bSlot.startTime}`);
        return aDateTime.diff(bDateTime);
      });

      const closestSchedule = sorted[0];
      const slot = closestSchedule.relationships.slot.attributes;
      const bookingDate = dayjs(slot.date);
      const today = dayjs();
      const day: "Tomorrow" | "Today" | "Last Session" = bookingDate.isSame(
        today,
        "day",
      )
        ? "Today"
        : bookingDate.isAfter(today, "day")
          ? "Tomorrow"
          : "Last Session";
      const mappedData: ACtiveBooking = {
        id: getActiveBookingResponseToActiveBooking.data.id,
        day,
        startTime: convertTimeToAMOrPM(slot.startTime),
        endTime: convertTimeToAMOrPM(slot.endTime),
        meetPoint: closestSchedule.relationships.location.attributes.name,
        instructor: closestSchedule.relationships.slot.relationships.coach.attributes.name,
        type: slot.type,
        numberOfStudents: closestSchedule.relationships.athletes.length,
      };
      return [mappedData];
    }

    // Sort schedules by date + time (soonest first)
  } catch (error) {
    console.error("Error mapping active booking:", error);
    return [];
  }
};
