import { api } from "../api";

export interface Availability {
  date: string;
  startTime: string;
  endTime: string;
}
export interface AvailabilitiesProps {
  availabilities: Availability[];
  coachId: number;
}

export const addAvailabilities = async ({
  availabilities,
  coachId,
}: AvailabilitiesProps) => {
  //   const response = await api(`/coaches/${coachId}/availabilities`, {
  const response = await api(`/coaches/1/availabilities`, {
    method: "POST",
    body: JSON.stringify({ data: availabilities }),
  });
  console.log("Response FROM API", response);
  return response;
};
