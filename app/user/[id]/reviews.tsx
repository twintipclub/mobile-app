import { useLocalSearchParams } from "expo-router";
import ScreenContainer from "@/components/common/ScreenContainer";
import ReviewsHeader from "@/components/profile/reviews/ReviewsHeader";
import ReviewsList from "@/components/profile/reviews/ReviewsList";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getTeacherReviews } from "@/services/teacher/getTecherReviews";
import { useApiQuery } from "@/hooks/useApiQuery";

interface Props {}

export default function Reviews({}: Props) {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isError, isLoading } = useApiQuery(
    ["teacher-reviews", id],
    () => getTeacherReviews({ id }),
  );

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  let averageRating = 0;
  if ((data ?? []).length > 0) {
    averageRating =
      (data ?? []).reduce((acc, item) => acc + item.rating, 0) /
      (data ?? []).length;
  }

  return (
    <ScreenContainer className="gap-8 pb-0">
      <ReviewsHeader
        numberOfReviews={data?.length ?? 0}
        averageRating={averageRating}
      />
      {data && !data?.length && <NoData text="No Reviews Found" />}
      <ReviewsList data={data ?? []} />
    </ScreenContainer>
  );
}
