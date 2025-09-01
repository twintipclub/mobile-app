type UserStatusProp = "booked" | "unbooked" | "review";
type UserRole = "user" | "athlete" | "coach";

interface CommonUserFields {
  id: number;
  roles: UserRole[];
  email: string;
  phone: string;
  token: string;
  status: UserStatusProp;
  firstName: string;
  lastName: string;
  birthdate?: string;
  homeDistrict: string;
  homeCity: string;
  homeAddress: string;
  avatar: ImageURLs | null;
}

interface ParentUser extends CommonUserFields {
  role: "user";
  nationality: string;
  statistics: {
    currentLevel: number;
    sessionsAttended: number;
    avgSessionDuration: string;
  };
}

interface TeacherUser extends CommonUserFields {
  role: "coach";
  gender: string;
  spokenLangs: string;
  emergencyName: string;
  emergencyCountryCode: string;
  emergencyPhone: string;
  seasonalNotApplicable: string;
  seasonalDistrict: string;
  seasonalCity: string;
  seasonalAddress: string;
  bankName: string;
  iban: string;
  bankAccountNumber: string;
  statistics: {
    rating: number;
    expertise: number;
    classGiven: string;
  };
}

interface ChildUser {
  id: number;
  role: "athlete";
  roles: UserRole[];
  token?: string;
  firstName: string;
  lastName: string;
  gender: string;
  spokenLanguages: string;
  school: string;
  parents?: ParentUser[];
  avatar: ImageURLs | null;
  statistics: {
    currentLevel: number | string;
    sessionsAttended: number;
    avgSessionDuration: string;
  };
}

type User = ParentUser | TeacherUser | ChildUser;
