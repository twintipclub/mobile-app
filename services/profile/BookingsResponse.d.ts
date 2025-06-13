import { Avatar } from "../@types/Avatar";

export interface BookingResponse {
  data: Booking[];
}

export interface Booking {
  type: "booking";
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
}

export interface Client {
  type: "profile";
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber: string;
    spokenLanguages: string[] | string | null;
    nationality: string;
    district: string | null;
    city: string | null;
    address: string | null;
    statistics: {
      currentLevel: string | number;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    roles: string[];
  };
  relationships: {
    avatar: any | Avatar | null;
  };
}

export interface Schedule {
  type: "schedule";
  id: number;
  attributes: {
    status: string;
    number: string;
  };
  relationships: {
    athletes: Athlete[];
    slot: Slot;
  };
}

export interface Athlete {
  type: "athlete";
  id: number;
  attributes: {
    gender: string;
    firstname: string;
    lastname: string;
    spokenLanguages: string[] | string | null;
    school: string | null;
    statistics: {
      currentLevel: string | number;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    pivot: {
      id: number;
      attended_at: string | null;
    };
  };
  relationships: {
    avatar: any | Avatar | null;
  };
}

export interface Slot {
  type: "slot";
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
}
