import { ImageSourcePropType } from "react-native";

export interface MyBooking {
  id: string | number;
  class: string;
  time: string;
  label?: string;
  level: string | number;
  location: string;
  coach: {
    id: string | number;
    avatar: ImageSourcePropType;
    firstName: string;
    lastName: string;
    languages: string;
  };
  children: {
    id: string | number;
    avatar: ImageSourcePropType;
  }[];
}



export type MyBookingDataResponse = {
  data: Booking[];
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
    client: Client;
    schedules: Schedule[];
  };
};

type Client = {
  type: string;
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber: string;
    spokenLanguages: string[] | string | null;
    nationality: string;
    district: string;
    city: string;
    address: string;
    statistics: {
      currentLevel: number | string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    roles: string[];
  };
  relationships: {
    avatar: any;
  };
};

type Schedule = {
  type: string;
  id: number;
  attributes: {
    status: string;
    number: string;
    isLocked: boolean;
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
    spokenLanguages: string[] | string;
    school: string | null;
    statistics: {
      currentLevel: number | string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    pivot: {
      id: number;
      attendedAt: string | null;
      noShow: boolean;
    };
  };
  relationships: {
    avatar: any;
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
  relationships: any[];
};