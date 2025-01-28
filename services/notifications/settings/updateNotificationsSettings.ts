import { NotificationsSettings } from "@/lib/mappers/notifications/NotificationsSettings";
import { UpdateNotificationsSettingsResponse } from "./UpdateNotificationsSettingsResponse";
import { api } from "@/services/api";

export const updateNotificationsSettings = async (
  data: NotificationsSettings,
) => {
  const response = await api<UpdateNotificationsSettingsResponse>(
    "/user/settings",
    {
      method: "PUT",
      body: JSON.stringify({
        data: {
          otp: {
            sms: data.loginSms,
            email: data.loginEmail,
          },
          reminders: {
            sms: data.smsReminders,
            email: data.emailReminders,
            push: data.pushNotificationReminders,
          },
          promotion: {
            sms: data.smsPromotions,
            email: data.emailPromotions,
            push: data.pushNotificationPromotions,
          },
        },
      }),
    },
  );

  return response;
};
