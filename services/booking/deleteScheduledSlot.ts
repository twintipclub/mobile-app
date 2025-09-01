import { api } from "../api";

export type UpdateSlotInBookingData = {
  scheduleId: string | number;
};

export const deleteScheduledSlot = async ({
  scheduleId,
}: UpdateSlotInBookingData) => {
  const response = await api(`/booking/schedules/${scheduleId}`, {
    method: "DELETE",
  });

  return response;
};
