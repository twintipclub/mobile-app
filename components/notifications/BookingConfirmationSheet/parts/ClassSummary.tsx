// @ts-nocheck
import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { BookingConfirmationSheetProps } from "@/components/notifications/BookingConfirmationSheet/parts/types";
import {
  CalendarIcon,
  GroupsIcon,
  RefugeIcon,
  ScheduleIcon,
} from "@/constants/icons";

export const InfoRow: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  className?: string;
}> = ({ icon, title, subtitle, className }) => (
  <View
    className={cn("flex flex-row items-start justify-start gap-2", className)}
  >
    {icon}
    <View>
      <Text className="text-base font-roboto-700 font-bold text-black">
        {title}
      </Text>
      <Text className="text-sm font-roboto-500 font-medium text-black">
        {subtitle}
      </Text>
    </View>
  </View>
);

const ClassSummary: React.FC<{
  classData: BookingConfirmationSheetProps["classData"];
}> = ({ classData }) => (
  <View className="gap-4">
    <InfoRow
      icon={<GroupsIcon />}
      title="Group session"
      subtitle="Class Type"
    />
    <InfoRow icon={<CalendarIcon />} title={classData.date} subtitle="Date" />
    <InfoRow
      icon={<ScheduleIcon />}
      title={classData.time.label}
      subtitle={classData.time.duration}
    />
    <InfoRow
      icon={<RefugeIcon />}
      title={classData.location}
      subtitle="Meetup point"
    />
  </View>
);

export default ClassSummary;
