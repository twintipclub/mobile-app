import React from "react";
import { ScrollView } from "react-native";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import NotificationItem from "@/components/notifications/NotificationItem";
import { CheckIcon } from "@/constants/icons";

const Notifications = () => {
  return (
    <>
      <ScreenHeader title={"Notifications"} href={"/home"} />
      <ScrollView className={`p-4`}>
        <NotificationItem
          icon={<CheckIcon />}
          title={"Booking Confirmed for this friday"}
          date={"10 Dec 2024"}
        />
        <Divider size={14} />
        <NotificationItem
          icon={<CheckIcon />}
          title={"You have been added to a group class this saturday"}
          date={"10 Dec 2024"}
        />
        <Divider size={14} />
        <NotificationItem
          icon={<CheckIcon />}
          title={"Booking Confirmed for this friday"}
          date={"10 Dec 2024"}
        />
      </ScrollView>
    </>
  );
};

export default Notifications;
