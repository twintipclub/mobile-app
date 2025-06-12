import { api } from "../api";

export const checkInAthlete = async ({ pivot }: { pivot: number }) => {
  console.log("pivot pivot pivot", pivot);

  const response = await api(`/athlete-schedules/${pivot}/attend`, {
    method: "PATCH",
  });
  console.log("Response from API Athlete Api attend", response);
  return response;
};
