import { router } from "expo-router";
import { View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import { useUser } from "@/store/user-context";
import {
  EditIcon,
  GalleryIcon,
  SocialLeaderboardIcon,
  StarIcon,
} from "@/constants/icons";

interface Props {}

export default function CurrentUserInfo({}: Props) {
  const { userRole } = useUser();

  const handleGoToEditInfo = () => {
    router.push({
      pathname: "/fill-user-info",
      params: { userId: "1" },
    });
  };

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

  const handleGoToCertifications = () => {
    router.push({
      pathname: "/user/certifications",
    });
  };

  const handleGoToReviews = () => {
    router.push({
      pathname: "/user/reviews",
    });
  };

  return (
    <View className="mx-4 rounded-xl bg-white">
      {userRole !== "child" && (
        <>
          <ArrowPressable
            text="Edit Information"
            Icon={<EditIcon />}
            onPress={handleGoToEditInfo}
          />
          <Divider size={0} className="mx-4" />
        </>
      )}

      {userRole !== "teacher" && (
        <>
          <ArrowPressable
            Icon={<SocialLeaderboardIcon />}
            text="Level Progress"
            onPress={handleGoToLevelProgress}
          />
          <Divider size={0} className="mx-4" />
          <ArrowPressable
            Icon={<GalleryIcon />}
            text="Video Gallery"
            onPress={handleGoToVideoGallery}
          />
        </>
      )}

      {userRole === "teacher" && (
        <>
          <ArrowPressable
            Icon={<SocialLeaderboardIcon />}
            text="Certifications"
            onPress={handleGoToCertifications}
          />
          <Divider size={0} className="mx-4" />
          <ArrowPressable
            Icon={<StarIcon />}
            text="Check Reviews"
            onPress={handleGoToReviews}
          />
        </>
      )}
    </View>
  );
}
