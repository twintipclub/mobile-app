import { api } from "../api";

export type updateBookingNoteData = {
  notes: string;
};

export const UpdateBookingNote = async ({ notes }: updateBookingNoteData) => {
  const response = await api(`/booking/notes`, {
    method: "PUT",
    body: JSON.stringify({ data: { notes } }),
  });
  return response;
};
