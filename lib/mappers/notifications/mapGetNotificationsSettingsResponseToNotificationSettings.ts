import { NotificationsSettings } from "./NotificationsSettings";
import { getNotificationsSettingsResponse } from "@/services/notifications/settings/getNotificationsSettingsResponse";

export const mapGetNotificationsSettingsResponseToNotificationSettings = (
  GetNotificationsSettingsResponse: getNotificationsSettingsResponse,
): NotificationsSettings => {
  try {
    const mappedData = {
      loginSms: GetNotificationsSettingsResponse.data.otp.sms,
      loginEmail: GetNotificationsSettingsResponse.data.otp.email,
      smsReminders: GetNotificationsSettingsResponse.data.reminders.sms,
      emailReminders: GetNotificationsSettingsResponse.data.reminders.email,
      pushNotificationReminders:
        GetNotificationsSettingsResponse.data.reminders.push,
      smsPromotions: GetNotificationsSettingsResponse.data.promotion.sms,
      emailPromotions: GetNotificationsSettingsResponse.data.promotion.email,
      pushNotificationPromotions:
        GetNotificationsSettingsResponse.data.promotion.push,
    };
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = {
      loginSms: false,
      loginEmail: false,
      smsReminders: false,
      emailReminders: false,
      pushNotificationReminders: false,
      smsPromotions: false,
      emailPromotions: false,
      pushNotificationPromotions: false,
    };
    return mappedData;
  }
};
