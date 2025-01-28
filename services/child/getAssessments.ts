import { mapAsseignmentsResponseToAssignments } from "@/lib/mappers/child/mapAssessmentsResponseToAssessments";
import { api } from "../api";
import { AssessmentsResponse } from "./AssessmentsResponse";

export const getAssessments = async ({ id }: { id: string | number }) => {
  const response = await api<AssessmentsResponse>(
    `/athletes/${id}/assessment`,
    {
      method: "GET",
    },
  );
  return mapAsseignmentsResponseToAssignments(response);
};
