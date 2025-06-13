export interface SearchSlotApiResponse {
  data: Slot[];
}

interface Slot {
  type: string;
  id: number;
  attributes: {
    label: string;
    type: "group" | "private";
    date: string; // ISO date format "YYYY-MM-DD"
    startTime: string; // 24-hour format "HH:MM"
    endTime: string; // 24-hour format "HH:MM"
    price: number;
    maxParticipants: number;
    availableSpots: number;
  };
  relationships: {
    locations: Location[];
    coach: Coach;
    sportLevel: SportLevel;
    schedule: string | null | Schedule;
  };
}

interface Location {
  type: "location";
  id: number;
  attributes: {
    name: string;
  };
}

interface Coach {
  type: "coach";
  id: number;
  attributes: {
    name: string;
    averageRating: number;
    spokenLanguages: string[]; // Language codes like "en", "de", etc.
    sessionsGiven: number;
  };
  relationships: {
    avatar: null;
    jobPosition: JobPosition;
  };
}

interface JobPosition {
  type: "jobPosition";
  id: number;
  attributes: {
    approvedAt: string; // ISO date format "YYYY-MM-DD"
    position: string;
  };
  relationships: any[]; // Empty array in the example
}

interface SportLevel {
  type: "sportLevel";
  id: number;
  attributes: {
    name: string; // e.g. "Level 1", "Level 2", etc.
  };
}

interface Schedule {
  type: string;
  id: number;
  attributes: {
    status: string; // e.g. "scheduled"
    number: string; // e.g. "Y215694"
  };
  relationships: any[]; // Empty array in the example
}
