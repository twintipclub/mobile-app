import { View } from "react-native";
import { capitalizeWord } from "@/lib/capitalizeWord";
import dayjs from "dayjs";
import { InfoRow } from "@/components/notifications/BookingConfirmationSheet/parts/ClassSummary";
import {
  CalendarIcon,
  GroupsIcon,
  RefugeIcon,
  ScheduleIcon,
} from "@/constants/icons";

type ClassDetailsProps = {
  sessionType?: string;
  date?: dayjs.Dayjs;
  startTime?: dayjs.Dayjs;
  endTime?: dayjs.Dayjs;
  location?: string;
  bookingNumber?: string;
  lessonNumber?: string;
};

function ClassDetails({
  sessionType,
  date,
  startTime,
  endTime,
  location,
  bookingNumber,
  lessonNumber,
}: ClassDetailsProps) {
  return (
    <View className="gap-4">
      <InfoRow
        icon={<GroupsIcon />}
        title={sessionType ? `${capitalizeWord(sessionType)} Session` : "N/A"}
        subtitle="Class Type"
      />
      <InfoRow
        icon={<CalendarIcon />}
        title={date ? `${date.format("D")}th of ${date.format("MMMM")}` : "N/A"}
        subtitle="Date"
      />
      <InfoRow
        icon={<ScheduleIcon />}
        title={startTime && endTime ? "Full Day Class" : "N/A"}
        subtitle={
          startTime && endTime
            ? `${startTime.format("h:m A")} to ${endTime.format("h:m A")}`
            : "N/A"
        }
      />
      <InfoRow
        icon={<RefugeIcon />}
        title={location || "N/A"}
        subtitle="Meetup point"
      />
      <InfoRow
        icon={<CalendarIcon />}
        title="Booking Number"
        subtitle={bookingNumber || "N/A"}
      />
      <InfoRow
        icon={<View className="size-6" />}
        title="Lesson Number"
        subtitle={lessonNumber || "N/A"}
        className="-mt-3"
      />
    </View>
  );
}

export default ClassDetails;
