export interface TeacherReviewResponse {
  type: string;
  id: number | string;
  attributes: {
    rating: number;
    comment: string;
  };
}
