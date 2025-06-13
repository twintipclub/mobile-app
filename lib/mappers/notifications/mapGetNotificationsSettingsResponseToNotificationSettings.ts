import { NotificationsSettings } from "./NotificationsSettings";
import { getNotificationsSettingsResponse } from "@/services/notifications/settings/getNotificationsSettingsResponse";

export const mapGetNotificationsSettingsResponseToNotificationSettings = (
  GetNotificationsSettingsResponse: getNotificationsSettingsResponse,
): NotificationsSettings => {
  try {
    const mappedData = {
      loginSms: GetNotificationsSettingsResponse.data.attributes.otp.sms,
      loginEmail: GetNotificationsSettingsResponse.data.attributes.otp.email,
      smsReminders:
        GetNotificationsSettingsResponse.data.attributes.reminders.sms,
      emailReminders:
        GetNotificationsSettingsResponse.data.attributes.reminders.email,
      pushNotificationReminders:
        GetNotificationsSettingsResponse.data.attributes.reminders.push,
      smsPromotions:
        GetNotificationsSettingsResponse.data.attributes.promotion.sms,
      emailPromotions:
        GetNotificationsSettingsResponse.data.attributes.promotion.email,
      pushNotificationPromotions:
        GetNotificationsSettingsResponse.data.attributes.promotion.push,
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
