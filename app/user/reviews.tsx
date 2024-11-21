import ScreenContainer from "@/components/common/ScreenContainer";
import ReviewsHeader from "@/components/profile/reviews/ReviewsHeader";
import ReviewsList from "@/components/profile/reviews/ReviewsList";

interface Props {}

export default function Reviews({}: Props) {
  return (
    <ScreenContainer className="gap-8 pb-0">
      <ReviewsHeader />
      <ReviewsList />
    </ScreenContainer>
  );
}
