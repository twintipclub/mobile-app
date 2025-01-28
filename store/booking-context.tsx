import React, { ReactNode, createContext, useContext, useState } from "react";
import {
  BookedSession,
  Booking,
} from "@/components/booking/parent&child/booking-types";

interface BookedSessionWithStatus extends BookedSession {
  paid: boolean;
}

interface BookingContextType {
  bookedSessions: BookedSessionWithStatus[];
  bookingType: "Group" | "Private";
  setBookingType: (type: "Group" | "Private") => void;
  isModifying: boolean;
  setIsModifying: (isModifying: boolean) => void;
  addSession: (
    booking: Booking,
    timing: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => void;
  removeSession: (sessionId: string) => void;
  clearSessions: () => void;
  markSessionsAsPaid: () => void;
  getTotalPrice: () => number;
  isBookingSelected: (bookingId: string) => boolean;
  getSelectedTiming: (
    bookingId: string,
  ) => "Full Day" | "Morning" | "Afternoon" | null;
  hasFullDayOverlap: () => boolean; // New method
  paidSessions: any[];
  setPaidSessions: (type: any) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [bookedSessions, setBookedSessions] = useState<
    BookedSessionWithStatus[]
  >([]);
  const [paidSessions, setPaidSessions] = useState<BookedSessionWithStatus[]>(
    [],
  );
  const [bookingType, setBookingType] = useState<"Group" | "Private">("Group");
  const [isModifying, setIsModifying] = useState<boolean>(false);

  const addSession = (
    booking: Booking,
    timing: "Full Day" | "Morning" | "Afternoon",
    price: number,
  ) => {
    const sessionPrice = price;

    setBookedSessions((prev) => {
      // Remove any existing session for this booking
      const filteredSessions = prev.filter(
        (session) => session.bookingId !== booking.id,
      );

      // Add new session
      return [
        ...filteredSessions,
        {
          id: `${booking.id}-${timing}-${Date.now()}`,
          bookingId: booking.id,
          timing,
          price: sessionPrice,
          title: booking.title,
          instructorName: booking.instructorName,
          paid: false,
        },
      ];
    });
  };

  const removeSession = (sessionId: string) => {
    setBookedSessions((prev) =>
      prev.filter((session) => session.bookingId !== sessionId),
    );
  };

  const clearSessions = () => {
    setBookedSessions([]);
  };

  const markSessionsAsPaid = () => {
    setPaidSessions((prev) => [...prev, ...bookedSessions]); // Move sessions to paidSessions
    setBookedSessions([]); // Clear bookedSessions
  };

  const getTotalPrice = () => {
    return bookedSessions.reduce((total, session) => total + session.price, 0);
  };

  const isBookingSelected = (bookingId: string) => {
    return bookedSessions.some((session) => session.bookingId === bookingId);
  };

  const getSelectedTiming = (bookingId: string) => {
    const session = bookedSessions.find(
      (session) => session.bookingId === bookingId,
    );
    return session ? session.timing : null;
  };

  const hasFullDayOverlap = () => {
    const fullDaySessions = bookedSessions.filter(
      (session) => session.timing === "Full Day",
    );
    return fullDaySessions.length > 1; // More than one full-day session indicates an overlap
  };

  return (
    <BookingContext.Provider
      value={{
        bookedSessions,
        bookingType,
        setBookingType,
        isModifying,
        setIsModifying,
        addSession,
        removeSession,
        clearSessions,
        markSessionsAsPaid,
        getTotalPrice,
        isBookingSelected,
        getSelectedTiming,
        hasFullDayOverlap,
        paidSessions,
        setPaidSessions,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
};
