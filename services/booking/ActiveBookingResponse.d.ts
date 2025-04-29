export type ActiveBookingResponse = {
  data: Booking;
};

type Booking = {
  type: "booking";
  id: number;
  attributes: {
    number: string;
    status: string;
    date: string;
    notes: string | null;
  };
  relationships: {
    client: ClientProfile;
    schedules: Schedule[];
  };
};

type ClientProfile = {
  type: "profile";
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber: string;
    spokenLanguages: string[];
    nationality: string | null;
    district: string | null;
    city: string | null;
    address: string;
    statistics: {
      currentLevel: string;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
  };
  relationships: {
    avatar: any; // null, or define if needed later
  };
};

type Schedule = {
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
};

type Athlete = {
  type: "athlete";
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
    avatar: any; // null, or define later if needed
  };
};

type Slot = {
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
  };
  relationships: any[]; // Empty for now
};
