import { FlatList, Pressable, Text, View } from "react-native";
import { TeacherReview } from "@/lib/mappers/teacher/mapTecherReviewsResponseToTeacherReview";
import Avatar from "@/components/common/Avatar";
import Divider from "@/components/common/Divider";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getTeacherReviews } from "@/services/teacher/getTecherReviews";
import { useApiQuery } from "@/hooks/useApiQuery";
import { RedFlag, StarIcon, StarOutlineIcon } from "@/constants/icons";

interface Props {
  id: string;
}
const renderReview = ({ item }: { item: TeacherReview }) => (
  <View className="bg-white p-4 rounded-xl gap-4">
    <View className="flex-row items-center gap-2">
      <Avatar source={item.reviewImage as any} size={32} />

      <View className="gap-1">
        <Text className="text-sm font-bold font-roboto-700 leading-[16.4px]">
          {item.reviewerName}
        </Text>
        <Text className="text-sm font-medium font-roboto-500 leading-[16.4px]">
          {item.date}
        </Text>
      </View>
    </View>

    <View className="flex-row gap-1 items-center">
      {Array(item.rating)
        .fill(0)
        .map((_, index) =>
          index < item.rating ? (
            <StarIcon key={`star-${index}`} />
          ) : (
            <StarOutlineIcon key={`star-${index}`} />
          ),
        )}
    </View>

    <Text className="text-base font-roboto-400 leading-[18.75px] tracking-wide">
      {item.review}
    </Text>

    <Divider />

    <Pressable className="flex-row gap-2 items-center">
      <RedFlag />
      <Text className="text-sm font-medium font-roboto-500 leading-[16.4px]">
        Report Review
      </Text>
    </Pressable>
  </View>
);

export default function ReviewsList({ id }: Props) {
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

  if (!data) {
    return <NoData text="No Reviews Found" />;
  }
  console.log("from the component", data);

  return (
    <FlatList
      data={data}
      renderItem={renderReview}
      keyExtractor={(item, index) => item.reviewerName + index}
      contentContainerStyle={{ gap: 16 }}
      id={id}
    />
  );
}
