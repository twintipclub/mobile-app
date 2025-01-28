import { NotificationResponse } from "@/services/notifications/NotificationsResponse";

export const mapNotificationsResponseToNotifications = (
  notificationResponse: NotificationResponse,
) => {
  try {
    const mappedData = notificationResponse.data.map((notification) => ({
      id: notification.id,
      title: notification.attributes.text,
    }));
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = [
      {
        id: -1,
        title: "",
      },
    ];
    return mappedData;
  }
};
