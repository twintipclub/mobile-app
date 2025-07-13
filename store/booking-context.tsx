import React, { ReactNode, createContext, useContext, useState } from "react";
import dayjs from "dayjs";
import {
  BookedSession,
  Booking,
} from "@/components/booking/parent&child/booking-types";

interface BookedSessionWithStatus extends BookedSession {
  paid: boolean;
  isPending?: boolean;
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
    children?: Partial<ChildUser>[],
    meetupPoint?: string,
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
  hasOverlap: (
    timing: "Full Day" | "Morning" | "Afternoon",
    date: dayjs.Dayjs,
  ) => boolean;
  paidSessions: BookedSessionWithStatus[];
  setPaidSessions: (type: any) => void;
  addChildrenToSession: (
    booking: Booking,
    child: Partial<ChildUser>,
    price: number,
    meetupPoint?: string,
  ) => void;
  getSelectedChildren: (bookingId: string) => Partial<ChildUser>[];
  addMeetupPointToSession: (sessionId: string, meetupPoint: string) => void;
  getSelectedMeetupPoint: (bookingId: string) => string | undefined;
  clearChildrenFromSession: (bookingId: string) => void;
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
    children?: Partial<ChildUser>[],
    meetupPoint?: string,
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
          date: dayjs(booking.date),
          children,
          paid: false,
          isPending: false,
          meetupPoint,
        },
      ];
    });
  };

  const addChildrenToSession = (
    booking: Booking,
    child: Partial<ChildUser>,
    price: number,
    meetupPoint?: string,
  ) => {
    setBookedSessions((prev) => {
      if (!prev.some((session) => session.bookingId === booking.id)) {
        return [
          ...prev,
          {
            id: `${booking.id}-${Date.now()}`,
            bookingId: booking.id,
            title: booking.title,
            instructorName: booking.instructorName,
            paid: false,
            date: dayjs(booking.date),
            isPending: true,
            children: [child],
            price,
            meetupPoint,
          },
        ];
      }
      return prev.map((session) => {
        if (session.bookingId === booking.id) {
          if (
            session.children?.length === 1 &&
            session.children[0].id === child.id
          ) {
            return {
              ...session,
              childrenIds: [],
            };
          }

          return {
            ...session,
            children: session.children?.find((c) => c.id === child.id)
              ? session.children.filter((child) => child.id !== child.id)
              : [...(session.children || []), child],
          };
        }
        return session;
      });
    });
  };

  const getSelectedChildren = (bookingId: string) => {
    const session = bookedSessions.find(
      (session) => session.bookingId === bookingId,
    );

    if (!session || !session.children) return [];

    return session.children;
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

  const hasOverlap = (
    timing: "Full Day" | "Morning" | "Afternoon",
    date: dayjs.Dayjs,
  ) => {
    const bookedSessionsOnDate = bookedSessions.filter((session) =>
      session.date.isSame(date, "day"),
    );
    const isThereFullDaySessionMoreThanOnce =
      bookedSessionsOnDate.filter((session) => session.timing === "Full Day")
        .length > 1;
    if (isThereFullDaySessionMoreThanOnce) {
      return true; // If there are multiple full-day sessions, return true
    }
    const timingExistsMoreThanOnce =
      bookedSessionsOnDate.filter(
        (session) => session.timing === timing || session.timing === "Full Day",
      ).length > 1;

    return timingExistsMoreThanOnce;
  };

  const addMeetupPointToSession = (bookingId: string, meetupPoint: string) => {
    console.log(
      "addMeetupPointToSession",
      bookingId,
      meetupPoint,
      bookedSessions,
      bookedSessions.map((session) =>
        session.bookingId === bookingId ? { ...session, meetupPoint } : session,
      ),
    );
    setBookedSessions((prev) =>
      prev.map((session) =>
        session.bookingId === bookingId ? { ...session, meetupPoint } : session,
      ),
    );
  };

  const getSelectedMeetupPoint = (bookingId: string) => {
    const session = bookedSessions.find(
      (session) => session.bookingId === bookingId,
    );

    console.log("getSelectedMeetupPoint", session, bookingId);

    return session ? session.meetupPoint : undefined;
  };

  const clearChildrenFromSession = (bookingId: string) => {
    setBookedSessions((prev) =>
      prev.map((session) =>
        session.bookingId === bookingId
          ? { ...session, children: [] }
          : session,
      ),
    );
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
        hasOverlap,
        paidSessions,
        setPaidSessions,
        addChildrenToSession,
        getSelectedChildren,
        addMeetupPointToSession,
        getSelectedMeetupPoint,
        clearChildrenFromSession,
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
