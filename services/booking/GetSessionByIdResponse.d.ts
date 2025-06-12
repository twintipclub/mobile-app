export interface GetSessionByIdResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      status: string;
      number: string;
      isLocked: boolean;
    };
    relationships: {
      athletes: Athlete[];
      booking: Booking;
      slot: Slot;
      location: Location;
    };
  };
}

interface Athlete {
  type: string;
  id: number;
  attributes: {
    gender: string;
    firstname: string;
    lastname: string;
    spokenLanguages: string[];
    school: null;
    statistics: {
      currentLevel: string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    pivot: {
      id: number;
      attendedAt: null;
    };
  };
  relationships: {
    avatar: null | Avatar | string;
  };
}

interface Booking {
  type: string;
  id: number;
  attributes: {
    number: string;
    status: string;
    date: string;
    notes: null;
  };
  relationships: {
    client: Profile;
    schedules: Schedule[];
  };
}

interface Profile {
  type: string;
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: null;
    phoneNumber: string;
    spokenLanguages: string[];
    nationality: null;
    district: null;
    city: null;
    address: string;
    statistics: {
      currentLevel: string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
    roles: [];
  };
  relationships: {
    avatar: null;
  };
}

interface Schedule {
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
}

interface Slot {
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
  relationships?: {
    coach?: Coach;
  };
}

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
    avatar: null;
  };
}

interface Location {
  type: string;
  id: number;
  attributes: {
    name: string;
  };
}
