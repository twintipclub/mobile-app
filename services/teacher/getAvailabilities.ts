import { api } from "@/services/api";

export type Availability = {
  type: "availability";
  id: number;
  attributes: {
    date: string;
    startTime: string;
    endTime: string;
  };
};

export type getAvailabilitiesResponse = {
  data: Availability[];
};
export const getAvailabilities = async ({ id }: { id: number }) => {
  //   const response = await api<TeacherProfileResponse>(`/coaches/${id}/certifications`, {
  const response = await api<getAvailabilitiesResponse>(
    `/coaches/1/availabilities?page=6`,
    {
      method: "GET",
    },
  );
  return response;
};
