import { api } from "../api";

export type CheckoutBookingData = {
  id: string | number;
  type: string;
  token: string;
};

export type CheckoutBookingResponse = {};
export const checkoutBooking = async ({
  id,
  type,
  token,
}: CheckoutBookingData) => {
  const response = await api<CheckoutBookingResponse>(
    `/bookings/${id}/checkout`,
    {
      method: "POST",
      body: JSON.stringify({ data: { type, token } }),
    },
  );

  return response;
};
