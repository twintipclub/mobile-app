import { router } from "expo-router";
import { Text, View } from "react-native";
import ArrowPressable from "../common/ArrowPressable";
import Divider from "../common/Divider";
import Certifications from "./Certifications";
import {
  GalleryIcon,
  SocialLeaderboardIcon,
  StarIcon,
  TranslateIcon,
} from "@/constants/icons";

interface Props {
  user: Partial<User>;
  childId?: number | string;
}

export default function NormalUserInfo({ user, childId }: Props) {
  const handleGoToLevelProgress = () => {
    router.push({
      pathname: "/user/[id]/skills",
      params: { id: user?.id },
    });
  };

  const handleGoToVideoGallery = () => {
    router.push({
      pathname: "/user/[id]/gallery",
      params: { id: (childId ?? user?.id ?? "").toString() },
    });
  };

  const handleGoToReviews = ({ id }: { id: number }) => {
    console.log("id", user.id);
    router.push({
      pathname: "/user/[id]/reviews",
      params: { id },
    });
  };
  console.log("user from Normal NormalUserInfo?? ", user);
  return (
    <View className={`mx-4 rounded-xl bg-white`}>
      <View className="p-4">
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
          className={`ml-[38px] flex-1 text-lg font-roboto-400 font-normal tracking-tight text-black `}
        >
          {user.spokenLanguages}
        </Text>
      </View>
      <Divider className="mx-4" />
      {user.role !== "coach" && (
        <>
          <ArrowPressable
            Icon={<SocialLeaderboardIcon />}
            text={"Level Progress"}
            onPress={handleGoToLevelProgress}
          />
          <Divider className="mx-4" />
          <ArrowPressable
            Icon={<GalleryIcon />}
            text={"Video Gallery"}
            onPress={handleGoToVideoGallery}
          />
        </>
      )}
      {user.role === "coach" && (
        <>
          <Certifications data={user.certifications} />
          <Divider className="mx-4" />
          <ArrowPressable
            Icon={<StarIcon fill="#0471af" />}
            text="Check Reviews"
            onPress={() => handleGoToReviews({ id: user.id })}
          />
        </>
      )}
    </View>
  );
}
