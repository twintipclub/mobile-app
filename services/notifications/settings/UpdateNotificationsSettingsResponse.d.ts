import { NotificationsSettings } from "./NotificationsSettings";

export interface UpdateNotificationsSettingsResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      phoneNumber: string;
      email: string | null;
      email_verified_at: string | null;
      phone_verified_at: string | null;
      settings: NotificationsSettings;
    };
    relationships: [];
  };
}
