import { router } from "expo-router";
import { View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import {
  EditIcon,
  GalleryIcon,
  SocialLeaderboardIcon,
  StarIcon,
} from "@/constants/icons";

type CurrentUserInfoProps = {
  user: Partial<User>;
  childId? : string | number;
};

export default function CurrentUserInfo({ user , childId }: CurrentUserInfoProps) {
  const handleGoToEditInfo = () => {
    router.push({
      pathname: "/fill-user-info",
      params: { userId: user?.id },
    });
  };

  const handleGoToLevelProgress = () => {
    router.push({
      pathname: "/user/[id]/skills",
      params: { id: user?.id },
    });
  };

  const handleGoToVideoGallery = () => {
    // console.log("Go to video gallery clickedclickedclickedclickedclickedclickedclicked" , id);
    
    router.push({
      pathname: "/user/[id]/gallery",
      params: { id: ((childId ?? user?.id) ?? '').toString() },
    });
  };

  const handleGoToCertifications = () => {
    router.push({
      pathname: "/user/certifications",
    });
  };

  const handleGoToReviews = () => {
    router.push({
      pathname: "/user/[id]/reviews",
      params: { id: user?.id },
    });
  };

  return (
    <View className="mx-4 rounded-xl bg-white">
      {user?.role !== "athlete" && (
        <>
          <ArrowPressable
            text="Edit Information"
            Icon={<EditIcon />}
            onPress={handleGoToEditInfo}
          />
          <Divider size={0} className="mx-4" />
        </>
      )}

      {user?.role !== "coach" && (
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

      {user?.role === "coach" && (
        <>
          <ArrowPressable
            Icon={<SocialLeaderboardIcon />}
            text="Certifications"
            onPress={handleGoToCertifications}
          />
          <Divider size={0} className="mx-4" />
          <ArrowPressable
            Icon={<StarIcon fill="#0471af" />}
            text="Check Reviews"
            onPress={handleGoToReviews}
          />
        </>
      )}
    </View>
  );
}
