import { FlatList, Pressable, Text, View } from "react-native";
import Avatar from "@/components/common/Avatar";
import Divider from "@/components/common/Divider";
import { RedFlag, StarIcon, StarOutlineIcon } from "@/constants/icons";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {}

const renderReview = ({ item }: { item: (typeof REVIEWS)[0] }) => (
  <View className="bg-white p-4 rounded-xl gap-4">
    <View className="flex-row items-center gap-2">
      <Avatar source={item.reviewImage} size={32} />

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
      {Array(5)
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
      John gave an amazing session, i like how we fixed my carving and gave me
      tips on improving my jumps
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

export default function ReviewsList({}: Props) {
  return (
    <FlatList
      data={REVIEWS}
      renderItem={renderReview}
      keyExtractor={(item, index) => item.reviewerName + index}
      contentContainerStyle={{ gap: 16 }}
    />
  );
}

const REVIEWS = [
  {
    reviewImage: DummyProfileImage,
    reviewerName: "Mark Deo",
    date: "2 Days age",
    rating: 5,
    review:
      "John gave an amazing session, i like how we fixed my carving and gave me tips on improving my jumps",
  },
  {
    reviewImage: DummyProfileImage,
    reviewerName: "Mark Deo",
    date: "2 Days age",
    rating: 5,
    review:
      "John gave an amazing session, i like how we fixed my carving and gave me tips on improving my jumps",
  },
  {
    reviewImage: DummyProfileImage,
    reviewerName: "Mark Deo",
    date: "2 Days age",
    rating: 5,
    review:
      "John gave an amazing session, i like how we fixed my carving and gave me tips on improving my jumps",
  },
  {
    reviewImage: DummyProfileImage,
    reviewerName: "Mark Deo",
    date: "2 Days age",
    rating: 3,
    review:
      "John gave an amazing session, i like how we fixed my carving and gave me tips on improving my jumps",
  },
];
