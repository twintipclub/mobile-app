import { router } from "expo-router";
import { Text, View } from "react-native";
import Divider from "../common/Divider";
import LinkItem from "../home/LinkItem";
import {
  GalleryIcon,
  SocialLeaderboardIcon,
  TranslateIcon,
} from "@/constants/icons";

interface Props {}

export default function NormalUserInfo({}: Props) {
  const handleGoToLevelProgress = () => {
    router.push({
      pathname: "/user/skills",
    });
  };

  const handleGoToVideoGallery = () => {
    router.push({
      pathname: "/user/gallery",
    });
  };

  return (
    <View className={`mx-4 rounded-xl bg-white p-4`}>
      <View className={`flex flex-row items-center justify-start gap-4`}>
        <View>
          <TranslateIcon />
        </View>
        <Text
          className={`flex-1 text-lg font-roboto-500 font-medium tracking-tight text-black`}
        >
          Languages Spoken
        </Text>
      </View>
      <Text
        className={`ml-[38px] flex-1 text-lg font-roboto-400 font-normal tracking-tight text-black`}
      >
        English | French | Arabic
      </Text>
      <Divider size={16} />
      <LinkItem
        icon={<SocialLeaderboardIcon />}
        onPress={handleGoToLevelProgress}
        title={"Level Progress"}
      />
      <Divider size={16} />
      <LinkItem
        icon={<GalleryIcon />}
        onPress={handleGoToVideoGallery}
        title={"Video Gallery"}
      />
    </View>
  );
}
