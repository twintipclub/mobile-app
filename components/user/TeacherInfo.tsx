import { router } from "expo-router";
import { Text, View } from "react-native";
import Divider from "@/components/common/Divider";
import LinkItem from "@/components/home/LinkItem";
import {
  SocialLeaderboardIcon,
  StarIcon,
  TranslateIcon,
} from "@/constants/icons";

export default function TeacherInfo() {
  const handleGoToReviews = () => {
    router.push({
      pathname: "/user/[id]/reviews",
    });
  };

  return (
    <View className="mx-4 rounded-xl bg-white p-4">
      <View className={`flex flex-row items-start justify-start gap-4 `}>
        <View>
          <TranslateIcon />
        </View>
        <View className={`flex items-start justify-start`}>
          <Text
            className={`text-lg font-roboto-500 font-medium tracking-tight text-black`}
          >
            Languages Spoken
          </Text>
          <Text
            className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
          >
            English | French | Arabic
          </Text>
        </View>
      </View>
      <Divider size={16} />
      <View className={`flex flex-row items-start justify-start gap-4 `}>
        <View>
          <SocialLeaderboardIcon />
        </View>
        <View className={`flex items-start justify-start`}>
          <Text
            className={`text-lg font-roboto-500 font-medium tracking-tight text-black`}
          >
            Certifications
          </Text>
          <Text
            className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
          >
            Certificate 1
          </Text>
          <Text
            className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
          >
            Certificate 2
          </Text>
          <Text
            className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
          >
            Certificate 3
          </Text>
        </View>
      </View>

      <Divider size={16} />
      <LinkItem
        icon={<StarIcon />}
        title="Check Reviews"
        onPress={handleGoToReviews}
      />
    </View>
  );
}
