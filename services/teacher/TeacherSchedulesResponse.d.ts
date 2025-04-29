// Represents an athlete's statistics
interface AthleteStatistics {
  currentLevel: string;
  sessionsAttended: number;
  avgSessionDuration: string;
}

// Represents an athlete
interface Athlete {
  type: string;
  id: number;
  attributes: {
    gender: string;
    firstname: string;
    lastname: string;
    spokenLanguages: string[];
    school: string | null;
    statistics: AthleteStatistics;
  };
  relationships: {
    avatar: null; // Assuming avatar is always null based on the data
  };
}

// Represents a slot
interface Slot {
  type: string;
  id: number;
  attributes: {
    label: string;
    type: string;
    date: string; // ISO date string (e.g., "2025-05-13")
    startTime: string; // Time string (e.g., "15:07")
    endTime: string; // Time string (e.g., "12:30")
    price: number;
    maxParticipants: number;
    availableSpots: number;
  };
  relationships: []; // Empty array based on the data
}

// Represents a location
interface Location {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
}

// Represents a schedule
interface Schedule {
  type: string;
  id: number;
  attributes: {
    status: string;
    number: string; // e.g., "Y947668"
  };
  relationships: {
    athletes: Athlete[];
    slot: Slot;
    location: Location;
  };
}

// Represents pagination links
interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

// Represents the full API response
export type TeacherSchedulesResponse = {
  data: Schedule[];
};
