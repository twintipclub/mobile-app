import { Avatar } from "../@types/Avatar";

export type BookingResponse = {
  data: Booking[];
};

type Booking = {
  type: string;
  id: number;
  attributes: {
    number: string;
    status: string;
    date: string;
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
    firstname: string | null;
    lastname: string | null;
    email: string | null;
    phoneNumber: string | null;
    spokenLanguages: string[] | null;
    nationality: string | null;
    district: string | null;
    city: string | null;
    address: string | null;
    statistics: {
      currentLevel: number;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
  };
  relationships: {
    avatar: Avatar | null;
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
  };
  relationships: {
    avatar: Avatar | null;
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
  };
  relationships: {
    schedule: ScheduleMinimal;
  };
};

type ScheduleMinimal = {
  type: string;
  id: number;
  attributes: {
    status: string;
    number: string;
  };
  relationships: [];
};
