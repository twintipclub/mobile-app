import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import Chip from "@/components/ui/Chip";
import { ArrowBackIcon, StarIcon } from "@/constants/icons";

interface Props {
  numberOfReviews: number;
  averageRating: number;
}

export default function ReviewsHeader({
  numberOfReviews,
  averageRating,
}: Props) {
  const handleGoBack = () => {
    router.back();
  };

  return (
    <View className="gap-4">
      <View className="flex-row justify-between">
        <Pressable className="h-6 w-6 pl-1.5" onPress={handleGoBack}>
          <ArrowBackIcon />
        </Pressable>

        <Chip>{numberOfReviews} Reviews</Chip>
      </View>

      <Text className="text-[#7B7881] font-bold font-roboto-700 text-lg leading-7 tracking-wide">
        Reviews
      </Text>

      <View className="flex-row gap-2 items-center">
        <StarIcon width={32} height={32} />
        <Text className="text-[32px] leading-[37.5px] font-bold font-roboto-700">
          {averageRating.toFixed(1)}
        </Text>
      </View>
    </View>
  );
}
