export interface Booking {
  id: string;
  title: string;
  timing: string;
  price: number;
  instructorName?: string;
  instructorLanguages?: string[];
  slope: string;
  instructorAVGRate?: number | string;
  instructorImage?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  type?: string;
  numberOfSpots?: string | number;
  level?: string;
  locations?: string[];
  coachId?: string | number;

}

export interface BookedSession {
  id: string;
  bookingId: string;
  timing: "Full Day" | "Morning" | "Afternoon";
  price: number;
  title: string;
  instructorName: string;
  children?: Partial<ChildUser>[];
  meetupPoint?: string;
  numberOfSpots?: string | number;
}
