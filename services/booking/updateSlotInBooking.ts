import { api } from "../api";

export type UpdateSlotInBookingData = {
  scheduleId: string | number;
  slotId: string | number;
  locationId: string | number;
  athletes: { id: string }[];
};

export const updateSlotInBooking = async ({
  scheduleId,
  slotId,
  locationId,
  athletes,
}: UpdateSlotInBookingData) => {
  const response = await api(`/booking/schedules/${scheduleId}`, {
    method: "PATCH",
    body: JSON.stringify({ data: { slotId, locationId, athletes } }),
  });

  return response;
};
