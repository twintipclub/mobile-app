import { api } from "../api";

export type updateBookingsNoteProps = {
  notes: string;
  id: number;
};
export const updateBookingsNote = async ({
  notes,
  id,
}: updateBookingsNoteProps) => {
  const response = await api(`/bookings/${id}/note`, {
    method: "PUT",
    body: JSON.stringify({ data: { notes } }),
  });
  return response;
};
