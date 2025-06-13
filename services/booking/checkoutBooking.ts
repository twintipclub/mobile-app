import { api } from "../api";

export type CheckoutBookingData = {
  id: string | number;
};

export type CheckoutBookingResponse = {
  data: {
    sessionId: string;
  };
};
export const checkoutBooking = async ({ id }: CheckoutBookingData) => {
  console.log("id before enter the checkouttt api " , id);
  
  const response = await api<CheckoutBookingResponse>(
    `/bookings/${id}/checkout`,
    {
      method: "POST",
    },
  );
  console.log("response from api" , response.data);
  return response;
};
