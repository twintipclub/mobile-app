import { mapGetNotificationsSettingsResponseToNotificationSettings } from "@/lib/mappers/notifications/mapGetNotificationsSettingsResponseToNotificationSettings";
import { getNotificationsSettingsResponse } from "./getNotificationsSettingsResponse";
import { api } from "@/services/api";

// TODO: Fire the real API request when the API is ready
export const getNotificationsSettings = async () => {
  // const response = await api<getNotificationsSettingsResponse>("/user/settings", { method: "GET" });

  // return mapGetNotificationsSettingsResponseToNotificationSettings(response);
  return Promise.resolve(DUMMY_DATA);
};

const DUMMY_DATA = {
  loginSms: true,
  loginEmail: true,
  smsReminders: true,
  emailReminders: true,
  pushNotificationReminders: true,
  smsPromotions: true,
  emailPromotions: true,
  pushNotificationPromotions: true,
};
