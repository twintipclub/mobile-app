// Represents a location
interface Location {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
}

// Represents a job position
interface JobPosition {
  type: string;
  id: number;
  attributes: {
    approvedAt: string; // ISO date string (e.g., "2025-04-17")
    position: string; // e.g., "ski coach" or "snowboard coach"
  };
  relationships: [];
}

// Represents a coach
interface Coach {
  type: string;
  id: number;
  attributes: {
    name: string;
    averageRating: number;
    spokenLanguages: string[];
    sessionsGiven: number;
  };
  relationships: {
    avatar: null; // Assuming avatar is always null based on the data
    jobPosition: JobPosition;
  };
}

// Represents a sport level
interface SportLevel {
  type: string;
  id: number;
  attributes: {
    name: string; // e.g., "Level 1"
  };
}

// Represents a schedule
interface Schedule {
  type: string;
  id: number;
  attributes: {
    status: string;
    number: string; // e.g., "Y338065"
  };
  relationships: [];
}

// Represents a slot
interface Slot {
  type: string;
  id: number;
  attributes: {
    label: string;
    type: string; // Based on data, only "private" is present
    date: string; // ISO date string (e.g., "2025-04-28")
    startTime: string; // Time string (e.g., "12:23")
    endTime: string; // Time string (e.g., "15:44")
    price: number;
    maxParticipants: number;
    availableSpots: number;
  };
  relationships: {
    locations: Location[];
    coach: Coach;
    sportLevel: SportLevel;
    schedule: Schedule | null;
  };
}

// Represents the full API response
export interface BookableAPIResponse {
  data: Slot[];
}
