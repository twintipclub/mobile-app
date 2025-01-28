import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import dayjs from "dayjs";
import { Formik } from "formik";
import ChildrenAttendanceSection from "@/components/booking/SeasonPass/ChildrenAttendanceSection";
import ClassTypeSection from "@/components/booking/SeasonPass/ClassTypeSection";
import { FormValues } from "@/components/booking/SeasonPass/FormTypes";
import DateSection from "@/components/booking/SeasonPass/SelectPeriodSection";
import SkiDaysSections from "@/components/booking/SeasonPass/SkiDaysSections";
import TimingsSection from "@/components/booking/SeasonPass/TimingsSection";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/constants/icons";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export default function SeasonPass() {
  const handleSubmit = (values: FormValues) => {
    console.log(values);
    if (values.classType === "group")
      router.push("/booking/preferred-trainers");
    else router.push("/booking/select-trainers");
  };

  return (
    <ScrollView>
      <ScreenContainer className="bg-white">
        <TitleHeader title="Season Pass" className="mb-9" />

        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({ handleSubmit }) => (
            <View className="gap-8">
              <ClassTypeSection />
              <DateSection />
              <SkiDaysSections />
              <TimingsSection />
              <ChildrenAttendanceSection />

              <Button
                onPress={handleSubmit}
                Icon={<ArrowRightIcon />}
                iconPosition="right"
                textColor="#fff"
              >
                Proceed
              </Button>
            </View>
          )}
        </Formik>
      </ScreenContainer>
    </ScrollView>
  );
}

const initialValues: FormValues = {
  classType: "group",
  fromDate: dayjs(),
  toDate: dayjs().add(1, "month"),
  repeatable: true,
  days: ["saturday", "sunday"],
  timings: "full-day",
  attendedChildren: [
    {
      id: "1",
      name: "John Doe",
      level: 8,
      image: DummyProfileImage,
      isAttending: true,
    },
    {
      id: "2",
      name: "Sarah",
      level: 8,
      image: AvatarPlaceholder,
    },
  ],
};
