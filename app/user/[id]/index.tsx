import React from "react";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import TeacherStats from "@/components/user/TeacherStats";
import UserBanner from "@/components/user/UserBanner";
import UserInfo from "@/components/user/UserInfo";
import UserStats from "@/components/user/UserStats";
import { getProfile } from "@/services/profile/getProfile";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";

const User = () => {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { user } = useUser();
  const isCurrentUser = Number(id) === user?.id;
  const { data, isLoading, isError } = useApiQuery(
    ["user", id],
    getProfile.bind(null, { id }),
    {
      enabled: !isCurrentUser,
      initialData: isCurrentUser ? user : null,
    },
  );

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  if (!data) {
    return <NoData text="No user data found" />;
  }

  return (
    <ScrollView>
      <View className="gap-8 pb-[93px]">
        <UserBanner
          title={`${data.firstName} ${data.lastName}`}
          avatar={getAvatarImage(data?.avatar)}
        />
        {user?.role === "coach" ? <TeacherStats /> : <UserStats />}
        <UserInfo isCurrentUser={isCurrentUser} userData={data} />
      </View>
    </ScrollView>
  );
};

export default User;
