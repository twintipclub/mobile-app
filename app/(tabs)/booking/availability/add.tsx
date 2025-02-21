import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import dayjs from "dayjs";
import { Formik } from "formik";
import DateSection from "@/components/booking/availability/add/DateSection";
import DaysSection from "@/components/booking/availability/add/DaysSection";
import { FormValues } from "@/components/booking/availability/add/FormTypes";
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
        <TitleHeader title="Manage Schedule" className="mb-9" />

        <Formik
          initialValues={
            {
              fromDate: dayjs(),
              toDate: dayjs().add(1, "month"),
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
