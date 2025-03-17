import { api } from "../api";

export type AddPaymentMethodToBookingData = {
  id: string | number;
  type: string;
  token: string;
};

export type AddPaymentMethodToBookingResponse = {};
export const addPaymentMethodToBooking = async ({
  id,
  type,
  token,
}: AddPaymentMethodToBookingData) => {
  const response = await api<AddPaymentMethodToBookingResponse>(
    `/bookings/${id}/payment-method`,
    {
      method: "POST",
      body: JSON.stringify({ data: { type, token } }),
    },
  );

  return response;
};
