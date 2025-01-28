import React from "react";
import { Pressable, Text, View } from "react-native";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import ClassSummary from "@/components/notifications/BookingConfirmationSheet/parts/ClassSummary";
import InstructorProfile from "@/components/notifications/BookingConfirmationSheet/parts/InstructorProfile";
import SectionTitle from "@/components/notifications/BookingConfirmationSheet/parts/SectionTitle";
import { BookingConfirmationSheetProps } from "@/components/notifications/BookingConfirmationSheet/parts/types";
import { CloseIcon, ConfirmIcon } from "@/constants/icons";

const BookingConfirmationSheet: React.FC<BookingConfirmationSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  classData = {
    type: "Group session",
    date: "10th of December",
    time: {
      label: "Full Day Class",
      duration: "8AM to 4PM",
    },
    location: "Refuge",
  },
  instructor = {
    name: "Charbel Doe",
    specialty: "Alpine Ski",
    avatarUrl: "https://avatarfiles.alphacoders.com/364/364538.png",
    languages: ["English", "French", "Arabic"],
    certifications: ["Certified Instructor"],
  },
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["88%"]}
    >
      <View
        className={`flex w-full flex-row items-center justify-end p-4 pr-0`}
      >
        <Pressable onPress={handleClose}>
          <CloseIcon />
        </Pressable>
      </View>
      <View className="mb-6 items-center">
        <ConfirmIcon />
      </View>
      <View className="mb-8 items-center">
        <Text className="text-4xl font-roboto-700 font-bold text-black">
          Booking confirmation
        </Text>
      </View>
      <View className="w-full rounded-xl bg-[#f5f5f5] p-4">
        <SectionTitle>Classes summary</SectionTitle>
        <ClassSummary classData={classData} />

        <Divider size={32} />

        <SectionTitle>About the instructor</SectionTitle>
        <InstructorProfile instructor={instructor} />
      </View>
    </ActionSheet>
  );
};

export default BookingConfirmationSheet;
