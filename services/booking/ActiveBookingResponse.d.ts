import { Avatar } from "../@types/Avatar";

export type ActiveBookingResponse = {
  data: Booking;
};
type Booking = {
  type: string;
  id: number;
  attributes: {
    number: string;
    status: string;
    date: string;
    notes: string | null;
  };
  relationships: {
    client: Profile;
    schedules: Schedule[];
  };
};

type Profile = {
  type: string;
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber: string;
    spokenLanguages: string[] | null;
    nationality: string;
    district: string | null;
    city: string | null;
    address: string | null;
    statistics: {
      currentLevel: number;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    roles: string[];
  };
  relationships: {
    avatar: Avatar|any | null;
  };
};

type Schedule = {
  type: string;
  id: number;
  attributes: {
    status: string;
    number: string;
  };
  relationships: {
    athletes: Athlete[];
    slot: Slot;
    location: Location;
  };
};

type Athlete = {
  type: string;
  id: number;
  attributes: {
    gender: string;
    firstname: string;
    lastname: string;
    spokenLanguages: string[];
    school: string | null;
    statistics: {
      currentLevel: string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    pivot: {
      id: number;
      attended_at: string | null;
    };
  };
  relationships: {
    avatar: Avatar|any | null;
  };
};

type Slot = {
  type: string;
  id: number;
  attributes: {
    label: string;
    type: string;
    date: string;
    startTime: string;
    endTime: string;
    price: number;
    maxParticipants: number;
    availableSpots: number;
  };
  relationships: {
    coach: Coach;
    sportLevel: SportLevel;
  };
};

type Coach = {
  type: string;
  id: number;
  attributes: {
    name: string;
    averageRating: number;
    spokenLanguages: string[];
    sessionsGiven: number;
  };
  relationships: {
    avatar: any | null;
  };
};

type SportLevel = {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
};

type Location = {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
};
