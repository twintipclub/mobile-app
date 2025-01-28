import { mapTeacherReviewsResponseToTeacherReview } from "@/lib/mappers/teacher/mapTecherReviewsResponseToTeacherReview";
import { api } from "../api";
import { TeacherReviewResponse } from "./TeacherReviewResponse";

export type TeacherReviewResponseDate = {
  data: TeacherReviewResponse[];
};
export const getTeacherReviews = async ({ id }: { id: number | string }) => {
  const response = await api<TeacherReviewResponseDate>(
    `/coaches/${id}/reviews`,
    {
      method: "GET",
    },
  );
  return mapTeacherReviewsResponseToTeacherReview(response);
};
