// Coach type
interface Coach {
  type: string;
  id: number;
  attributes: {
    name: string;
    approvedAt: string | null;
    averageRating: number;
    spokenLanguages: string[];
    position: string | null;
    sessionsGiven: number;
  };
}

// Location type
interface Location {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
}

// Slot Attributes
interface SlotAttributes {
  label: string;
  type: string; // you can replace with literal union: 'group' | 'private' | etc.
  date: string; // could use Date but it's a string here (ISO date format)
  startTime: string; // same here
  endTime: string;
  price: number;
  maxParticipants: number;
}

// Slot Relationships
interface SlotRelationships {
  locations: Location[];
  coach: Coach;
  schedule: any | null; 
}

// Main Slot type
interface Slot {
  type: string;
  id: number;
  attributes: SlotAttributes;
  relationships: SlotRelationships;
}

// If you want a list of slots:
export type BookableAPIResponse = { data: Slot[]};
