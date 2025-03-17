import { NotificationsSettings } from "../notifications/settings/NotificationsSettings";
import { Avatar } from "@/services/@types/Avatar";

export interface ProfileResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      firstname: string;
      lastname: string;
      email: string;
      phoneNumber: string;
      nationality: string;
      district: string;
      city: string;
      address: string;
      spokenLanguages?: string[] | string;
      statistics: {
        currentLevel: number | string;
        sessionsAttended: number;
        avgSessionDuration: string;
      };
    };
    relationships: {
      avatar?: Avatar;
      user: {
        type: UserRole;
        id: number;
        attributes: {
          phoneNumber: string;
          email: string;
          settings: NotificationsSettings;
        };
        relationships: {
          profile: [];
        };
      };
    };
  };
}
