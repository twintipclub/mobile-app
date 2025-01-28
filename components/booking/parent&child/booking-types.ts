export interface Booking {
  id: string;
  title: string;
  timing: string;
  price: number;
  instructorName: string;
  instructorLanguages: string[];
}

export interface BookedSession {
  id: string;
  bookingId: string;
  timing: "Full Day" | "Morning" | "Afternoon";
  price: number;
  title: string;
  instructorName: string;
}
