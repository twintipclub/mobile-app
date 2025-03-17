import { Avatar } from "../@types/Avatar";

interface ACtiveStatistics {
  currentLevel: number;
  sessionsAttended: number;
  avgSessionDuration: string;
}
interface ACtiveProfileAttributes {
  firstname: string;
  lastname: string ;
  email: string ;
  phoneNumber: string ;
  spokenLanguages: string[] ;
  nationality: string;
  district: string;
  city: string;
  address: string;
  statistics: ACtiveStatistics;
}

interface ACtiveProfileRelationships {
  avatar: Avatar | null;
}

interface ACtiveProfile {
  type: string;
  id: number;
  attributes: ACtiveProfileAttributes;
  relationships: ACtiveProfileRelationships;
}

interface ACtiveBookingAttributes {
  number: string;
  status: string;
  date: string;
}

interface ACtiveBookingRelationships {
  client: ACtiveProfile;
  schedules: [];
}

export interface ACtiveBookingAPIResponse {
  type: string;
  id: number;
  attributes: ACtiveBookingAttributes;
  relationships: ACtiveBookingRelationships;
}
