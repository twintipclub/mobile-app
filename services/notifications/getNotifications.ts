import { mapNotificationsResponseToNotifications } from "@/lib/mappers/notifications/mapNotificationsResponseToNotifications";
import { NotificationResponse } from "./NotificationsResponse";
import { api } from "@/services/api";

// export const getNotifications = (id: number | string) => async () => {
//   const response = await api<NotificationResponse>(
//     `/profiles/${id}/notifications`,
//     { method: "GET" },
//   );
//   return mapNotificationsResponseToNotifications(response);
// };

export const getNotifications = () => async () => {
  const response = await api<NotificationResponse>(`/me/notifications`, {
    method: "GET",
  });
  return mapNotificationsResponseToNotifications(response);
};
