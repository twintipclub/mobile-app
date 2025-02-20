import { api } from "../api";

export interface Review {
  rating: number;
  comment: string;
  scheduleId: string;
}

export const addReviewToSchedule = async ({
  rating,
  comment,
  scheduleId,
}: Review) => {
  const response = await api(`/schedules/${scheduleId}/reviews`, {
    method: "POST",
    body: JSON.stringify({ data: { rating, comment } }),
  });
  return response;
};
