import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import dayjs from "dayjs";
import { Formik } from "formik";
import ClassType from "@/components/booking/availability/add/ClassTypeSection";
import DateSection from "@/components/booking/availability/add/DateSection";
import DaysSection from "@/components/booking/availability/add/DaysSection";
import { FormValues } from "@/components/booking/availability/add/FormTypes";
import LevelsSection from "@/components/booking/availability/add/LevelsSction";
import StudentsNumberSection from "@/components/booking/availability/add/StudentsNumberSection";
import TimingsSection from "@/components/booking/availability/add/TimingsSection";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";

export default function Add() {
  const handleSubmit = () => {
    router.back();
  };

  return (
    <ScrollView
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="always"
    >
      <ScreenContainer className="bg-white">
        <TitleHeader title="Private Session" className="mb-9" />

        <Formik
          initialValues={
            {
              classType: "any",
              fromDate: dayjs(),
              toDate: dayjs().add(1, "month"),
              repeatable: false,
              days: ["saturday", "sunday"],
              timings: "full-day",
              level: "all",
              studentsNum: "3",
            } as FormValues
          }
          onSubmit={handleSubmit}
        >
          {({ handleSubmit }) => (
            <View className="gap-8">
              <ClassType />
              <DateSection />
              <DaysSection />
              <TimingsSection />
              <LevelsSection />
              <StudentsNumberSection />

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
