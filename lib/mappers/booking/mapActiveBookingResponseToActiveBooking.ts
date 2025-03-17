import dayjs from "dayjs";
import { ACtiveBookingResponse } from "@/services/booking/getActiveBooking";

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
  getActiveBookingResponseToActiveBooking: ACtiveBookingResponse,
): ACtiveBooking => {
  try {
    const bookingDate = dayjs(
      getActiveBookingResponseToActiveBooking.data.attributes.date,
    );
    const today = dayjs();
    const day: "Tomorrow" | "Today" | "Last Session" = bookingDate.isSame(
      today,
      "day",
    )
      ? "Today"
      : bookingDate.isAfter(today, "day")
        ? "Tomorrow"
        : "Last Session";

    const mappedData = {
      id: getActiveBookingResponseToActiveBooking.data.id,
      day: day,
      // TODO("Put The actual Data")
      startTime: "8:00 AM",
      endTime: "4:00 PM",
      meetPoint: "Refuge",
      instructor: "Charbel",
      type: "Private",
      numberOfStudents: 5,
    };
    return mappedData;
  } catch (error) {
    console.error("Error mapping active booking:", error);
    return {
      id: "",
      day: "",
      startTime: "",
      endTime: "",
      meetPoint: "",
      instructor: "",
      type: "",
      numberOfStudents: 0,
    };
  }
};
