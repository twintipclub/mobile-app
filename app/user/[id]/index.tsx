import React, { useRef } from "react";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { TeacherStatsProps } from "@/lib/mappers/teacher/mapTeacherProfileResponseToTeacherProfile";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import QRSheet from "@/components/child/QRSheet";
import ShareLoginLink from "@/components/child/ShareLoginLink";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import UserBanner from "@/components/user/UserBanner";
import UserInfo from "@/components/user/UserInfo";
import UserStats from "@/components/user/UserStats";
import { getMe } from "@/services/profile/getMe";
import { getProfile } from "@/services/profile/getProfile";
import { getTeacherProfile } from "@/services/teacher/getTeacherProfile";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useChildLogin } from "@/hooks/useChildLogin";
import { useUser } from "@/store/user-context";

const User = () => {
  const { id, isTeacher } = useLocalSearchParams<{
    id: string;
    isTeacher: string;
  }>();
  const isTeacherBoolean = isTeacher === "true";
  const { user } = useUser();
  const isCurrentUser = Number(id) === user?.id;
  const { data, isLoading, isError } = useApiQuery<
    TeacherStatsProps | Partial<User>
  >(
    isTeacherBoolean ? ["teacher", id] : ["user", id],
    isTeacherBoolean ? getTeacherProfile.bind(null, { id }) : getMe,
  );
  console.log("user profile", data);

  const { loginUrl, shareAccountLink, qrToken } = useChildLogin(
    id,
    data?.firstName,
  );
  const qrCodeRef = useRef<BottomSheetModalMethods>(null);
  const handleScanToShare = () => {
    qrCodeRef.current?.present();
  };

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  if (!data) {
    return <NoData text="No user data found" />;
  }

  console.log("id from index and isTeacher ", id, isTeacherBoolean);

  return (
    <ScrollView>
      <View className="gap-8 pb-[20px]">
        <UserBanner
          title={`${data.firstName} ${data.lastName}`}
          avatar={
            isTeacherBoolean
              ? data.avatar
              : (data?.avatar?.attributes?.avatar ?? "")
          }
        />
        <UserStats statistics={data} />
        <UserInfo
          isCurrentUser={isCurrentUser}
          userData={isCurrentUser ? user : data}
          childId={Number(id)}
        />
        {/* {user?.role === "user" && data.role === "athlete" && ( */}
        <View>
          <ShareLoginLink
            qrToken={qrToken}
            handleScanToShare={handleScanToShare}
            shareAccountLink={shareAccountLink}
          />

          <QRSheet
            link={loginUrl}
            ref={qrCodeRef}
            firstName={data?.firstName || ""}
          />
        </View>
        {/* )} */}
      </View>
    </ScrollView>
  );
};

export default User;
