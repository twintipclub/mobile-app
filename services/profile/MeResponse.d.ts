interface MeResponse {
  data: Data;
}

interface Data {
  type: string;
  id: number;
  attributes: Attributes;
  relationships: Relationships;
}

interface Relationships {
  avatar: Avatar;
  user: User;
}

interface User {
  type: string;
  id: number;
  attributes: Attributes2;
  relationships: any[];
}

interface Attributes2 {
  phoneNumber: string;
  email: null;
  email_verified_at: null;
  phone_verified_at: string;
  settings: Settings;
}

interface Settings {
  otp: Otp;
  reminders: Reminders;
  promotion: Reminders;
}

interface Reminders {
  sms: boolean;
  email: boolean;
  push: boolean;
}

interface Otp {
  sms: boolean;
  email: boolean;
}

interface Attributes {
  firstname: null;
  lastname: null;
  email: null;
  phoneNumber: null;
  spokenLanguages: null;
  nationality: null;
  district: null;
  city: null;
  address: null;
  statistics: Statistics;
  roles: UserRole[];
}

interface Statistics {
  currentLevel: number;
  sessionsAttended: number;
  avgSessionDuration: string;
}
