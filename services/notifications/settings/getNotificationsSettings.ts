import { mapGetNotificationsSettingsResponseToNotificationSettings } from "@/lib/mappers/notifications/mapGetNotificationsSettingsResponseToNotificationSettings";
import { getNotificationsSettingsResponse } from "./getNotificationsSettingsResponse";
import { api } from "@/services/api";

// TODO: Fire the real API request when the API is ready
export const getNotificationsSettings = async () => {
  const response = await api<getNotificationsSettingsResponse>(
    "/user/settings",
    { method: "GET" },
  );
  return mapGetNotificationsSettingsResponseToNotificationSettings(response);
};
