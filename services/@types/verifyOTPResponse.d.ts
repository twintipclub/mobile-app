import { NotificationsSettings } from "../notifications/settings/NotificationsSettings";
import { Avatar } from "./Avatar";

export interface ChangeVerifyOTPResponse {
  data: {
    type: UserRole;
    id: number;
    attributes: {
      phoneNumber: string;
      email: string | null;
      email_verified_at: string | null;
      phone_verified_at: string;
      settings: NotificationsSettings;
    };
    relationships: {
      profile: {
        type: string;
        id: number;
        attributes: {
          firstname: string | null;
          lastname: string | null;
          email: string | null;
          phoneNumber: string | null;
          spokenLanguages: string | null;
          nationality: string | null;
          district: string | null;
          city: string | null;
          address: string | null;
          statistics: {
            currentLevel: number;
            sessionsAttended: number;
            avgSessionDuration: string;
          };
          roles: UserRole[];
        };
        relationships: {
          avatar: Avatar | null;
        };
      };
    };
  };
}

export interface VerifyOTPResponse {
  data: {
    type: "user" | "athlete" | "coach"; // TODO: add user type
    id: number;
    attributes: {
      phoneNumber: string;
      email: string | null;
      email_verified_at: string | null;
      phone_verified_at: string;
      settings: NotificationsSettings;
    };
    relationships: {
      profile: {
        type: string;
        id: number;
        attributes: {
          firstname: string | null;
          lastname: string | null;
          email: string | null;
          phoneNumber: string | null;
          spokenLanguages: string | null;
          nationality: string | null;
          district: string | null;
          city: string | null;
          address: string | null;
          statistics: {
            currentLevel: number;
            sessionsAttended: number;
            avgSessionDuration: string;
          };
          roles: UserRole[];
        };
        relationships: {
          avatar: Avatar | null;
        };
      };
      token: {
        type: string;
        id: string | null;
        attributes: {
          token: string;
        };
      };
    };
  };
}
