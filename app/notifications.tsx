import React from "react";
import { ScrollView, View } from "react-native";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import NotificationItem from "@/components/notifications/NotificationItem";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getNotifications } from "@/services/notifications/getNotifications";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { CheckIcon } from "@/constants/icons";

const Notifications = () => {
  const { user } = useUser();
  const { data, isError, isLoading } = useApiQuery(
    ["notification", `${user?.id}`],
    getNotifications(),
  );

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  if (data?.length === 0 || !data)
    return <NoData text="No notifications for now." />;
  return (
    <>
      <ScreenHeader title="Notifications" href={"/home"} />
      <ScrollView className="p-4">
        {data?.map((item) => (
          <View key={`notification-${item.id}`}>
            <NotificationItem
              icon={<CheckIcon />}
              title={item?.title as string}
              date={"10 Dec 2024"}
            />
            <Divider size={14} />
          </View>
        ))}
      </ScrollView>
    </>
  );
};

export default Notifications;
