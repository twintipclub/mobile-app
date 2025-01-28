import { TeacherReviewResponseDate } from "@/services/teacher/getTecherReviews";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export interface TeacherReview {
  reviewImage: string;
  reviewerName: string;
  date: string;
  rating: number;
  review: string;
  id: number | string;
}

export const mapTeacherReviewsResponseToTeacherReview = (
  teacherReviewResponse: TeacherReviewResponseDate,
): TeacherReview[] => {
  const mappedData = teacherReviewResponse.data.map((item) => {
    return {
      reviewImage: DummyProfileImage,
      reviewerName: "Mark Deo",
      date: "2 days ago",
      rating: item.attributes.rating,
      review: item.attributes.comment,
      id: item.id,
    };
  });
  return mappedData;
};
