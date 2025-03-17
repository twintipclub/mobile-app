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
      currentLevel: string | number;
      sessionsAttended: number;
      avgSessionDuration: string;
    };
  };
  relationships: {
    avatar: string | null;
  };
};

type Slot = {
  type: string;
  id: string;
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
    schedule: {
      type: string;
      id: string;
      attributes: {
        status: string;
        number: string;
      };
      relationships: [];
    };
  };
};

type Schedule = {
  type: string;
  id: string;
  attributes: {
    status: string;
    number: string;
  };
  relationships: {
    athletes: Athlete[];
    slot: Slot;
  };
};

type MetaLinks = {
  url: string | null;
  label: string;
  active: boolean;
};

type Links = {
  first: string;
  last: string;
  prev: string | null;
  next: string | null;
};

type Meta = {
  current_page: number;
  from: number;
  last_page: number;
  links: MetaLinks[];
  path: string;
  per_page: number;
  to: number;
  total: number;
};
export type TeacherSchedulesResponse = {
  data: Schedule[];
};
