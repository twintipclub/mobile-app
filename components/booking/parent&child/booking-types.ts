import { Dayjs } from "dayjs";

export interface Booking {
  id: string;
  title: string;
  timing: string;
  price: number;
  instructorName?: string;
  instructorLanguages?: string[];
  slope: string;
  instructorAVGRate?: number | string;
  instructorImage?: AvatarURLs;
  date?: string;
  startTime?: string;
  endTime?: string;
  type?: string;
  numberOfSpots?: string | number;
  level?: string;
  locations?: string[];
  locationsId?: string[] | number[];
  coachId?: string | number;
  schedule: null | string | any;
  isBooked: boolean;
}

export interface BookedSession {
  id: string;
  bookingId: string;
  timing: "Full Day" | "Morning" | "Afternoon";
  price: number;
  title: string;
  date: Dayjs;
  instructorName: string;
  children?: Partial<ChildUser>[];
  meetupPoint?: string;
  numberOfSpots?: string | number;
}
