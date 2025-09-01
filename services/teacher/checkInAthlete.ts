import { api } from "../api";

export const checkInAthlete = async ({
  scheduleId,
  athleteId,
}: {
  scheduleId: number;
  athleteId: number;
}) => {
  const response = await api(`/schedules/${scheduleId}/attend`, {
    method: "PATCH",
    body: JSON.stringify({
      data: {
        athletes: [athleteId],
      },
    }),
  });
  console.log("Response from API Athlete Api attend", response);
  return response;
};
