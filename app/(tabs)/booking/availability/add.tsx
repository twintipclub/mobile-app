import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isoWeek from "dayjs/plugin/isoWeek";
import { Formik } from "formik";
import DateSection from "@/components/booking/availability/add/DateSection";
import DaysSection from "@/components/booking/availability/add/DaysSection";
import { FormValues } from "@/components/booking/availability/add/FormTypes";
import TimingsSection from "@/components/booking/availability/add/TimingsSection";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { addAvailabilities } from "@/services/teacher/addAvailabilities";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import Toast from "react-native-root-toast";

dayjs.extend(isoWeek);
dayjs.extend(isSameOrBefore);
dayjs.extend(isoWeek);

// Helper to get all valid dates in range based on selected days
const getDatesInRangeByDays = (
  start: dayjs.Dayjs,
  end: dayjs.Dayjs,
  days: string[],
): dayjs.Dayjs[] => {
  const result: dayjs.Dayjs[] = [];
  let current = start.startOf("day");

  while (current.isSameOrBefore(end, "day")) {
    const currentDay = current.format("dddd").toLowerCase();
    if (days.includes(currentDay)) {
      result.push(current);
    }
    current = current.add(1, "day");
  }

  return result;
};

export default function Add() {
  const { user } = useUser();
  const { mutate } = useApiMutation({
    mutationKey: ["add-availability"],
    mutationFn: addAvailabilities,
  });

  const handleSubmit = (values: FormValues) => {
    // Generate list of dates
    let relevantDates: dayjs.Dayjs[];
    if (values.isRange) {
      relevantDates = getDatesInRangeByDays(
        values.fromDate,
        values.toDate,
        values.days,
      );
    } else {
      relevantDates = values.dates;
    }
    // Get time range by type
    const getTimingRange = (timing: string) => {
      switch (timing) {
        case "full-day":
          return { startTime: "08:00", endTime: "16:00" };
        case "morning":
          return { startTime: "08:00", endTime: "12:00" };
        case "afternoon":
          return { startTime: "12:00", endTime: "16:00" };
        default:
          return { startTime: "00:00", endTime: "00:00" };
      }
    };
    // Format final output
    const formatted = relevantDates.map((date) => {
      const dayName = date.format("dddd").toLowerCase();
      let timing: string;

      if (values.isRange) {
        if (typeof values.timings === "object") {
          timing = values.timings[
            dayName as keyof typeof values.timings
          ] as string;
        } else {
          timing = values.timings;
        }
      } else {
        timing = values.timings as string;
      }
      const { startTime, endTime } = getTimingRange(timing);
      return {
        date: date.format("YYYY-MM-DD"),
        startTime,
        endTime,
      };
    });

    console.log("Formatted Output:", formatted);

    mutate(
      {
        coachId: user?.id as number,
        availabilities: formatted,
      },
      {
        onSuccess: (data) => {
          Toast.show("Availability added successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
          console.log("Data", data);
          // router.back();
        },
        onError: (error) => {
          Toast.show("Something went wrong, please try again later", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "red",
            textColor: "white",
          });
          console.log("Error", error);
        },
      },
    );
  };

  return (
    <ScrollView
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="always"
    >
      <ScreenContainer className="bg-white">
        <TitleHeader title="Manage Schedule" className="mb-9" />

        <Formik
          initialValues={
            {
              fromDate: dayjs().add(1, "day").startOf("day"),
              toDate: dayjs().add(15, "day").startOf("day"),
              dates: [
                dayjs(),
                dayjs().add(1, "day"),
                dayjs().add(3, "day"),
                dayjs().add(5, "day"),
              ],
              isRange: false,
              days: ["saturday", "sunday"],
              timings: "full-day",
            } as FormValues
          }
          onSubmit={handleSubmit}
        >
          {({ handleSubmit }) => (
            <View className="gap-8">
              <DateSection />
              <DaysSection />
              <TimingsSection />

              <Button
                containerClassName="bg-primary-500"
                textColor="#fff"
                onPress={handleSubmit}
              >
                Confirm
              </Button>
            </View>
          )}
        </Formik>
      </ScreenContainer>
    </ScrollView>
  );
}
