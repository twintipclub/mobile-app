import { api } from "../api";

export type updatePaymentMethodeData = {
  type: "card";
  id: string;
};

export const updatePaymentMethode = async ({
  type,
  id,
}: updatePaymentMethodeData) => {
  console.log("data brfore enter the payment", type, id);

  //   try {
  const response = await api(`/bookings/${id}/payment-method`, {
    method: "POST",
    body: JSON.stringify({ data: { type } }),
  });
  console.log("response after payment", response);
  return response;
  //   } catch (error) {
  //     console.log("error in update payment api ", { error });
  //   }
};
