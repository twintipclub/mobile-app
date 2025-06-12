import { api } from "../api";

export type AddSlotToBookingData = {
  slotId: string | number;
  locationId: string | number;
  athletes: { id: string }[];
};

export type AddSlotToBookingResponse = {
  success: boolean;
  data: {
    scheduleId: number;
    status: string;
  };
};
export const addSlotToBooking = async ({
  slotId,
  locationId,
  athletes,
}: AddSlotToBookingData) => {
  console.log("data before enter the api ", { slotId, locationId, athletes });

  const response = await api<AddSlotToBookingResponse>(`/booking/schedules`, {
    method: "POST",
    body: JSON.stringify({ data: { slotId, locationId, athletes } }),
  });
  console.log("response after add slot to booking", response);
  return response;
};
