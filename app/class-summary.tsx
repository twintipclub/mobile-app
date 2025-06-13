// ActionButtons.js
import React, { useCallback, useRef } from "react";
import { useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import InstructorChange from "@/components/booking/checkout/Modals/InstructorChange/InstructorChange";
import InstructorNoteSheet from "@/components/booking/checkout/Modals/InstructorNote/InstructorNote";
import RepeatBooking from "@/components/booking/checkout/Modals/RepeatBooking/RepeatBooking";
import ReviewInstructor from "@/components/booking/checkout/Modals/ReviewInstructor/ReviewInstructor";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import LinkItem from "@/components/home/LinkItem";
import { InfoRow } from "@/components/notifications/BookingConfirmationSheet/parts/ClassSummary";
import InstructorProfile from "@/components/notifications/BookingConfirmationSheet/parts/InstructorProfile";
import { useUser } from "@/store/user-context";
import {
  CalendarIcon,
  CancelBookingIcon,
  EditIcon,
  GroupsIcon,
  QRCodeIcon,
  RefugeIcon,
  ScheduleIcon,
  StarIcon,
} from "@/constants/icons";

const ActionButtons = ({ id }: { id: string }) => {
  const { user } = useUser();
  const isChild = user?.role === "athlete";
  const QrCodeModalRef = useRef<BottomSheetModalMethods>(null);
  const RepeatBookingModalRef = useRef<BottomSheetModalMethods>(null);
  const InstructorChangeModalRef = useRef<BottomSheetModalMethods>(null);
  const ReviewInstructorModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleQrCodeSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  const handleRepeatBookingSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  const handleInstructorChangeSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  const handleReviewInstructorSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openQrCodeSheet = () => {
    QrCodeModalRef.current?.present();
  };
  const openRepeatBookingSheet = () => {
    RepeatBookingModalRef.current?.present();
  };
  const openInstructorChangeSheet = () => {
    InstructorChangeModalRef.current?.present();
  };
  const openReviewInstructorSheet = () => {
    ReviewInstructorModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeQrCodeActionSheet = () => {
    QrCodeModalRef.current?.close();
  };

  const closeRepeatBookingActionSheet = () => {
    RepeatBookingModalRef.current?.close();
  };

  const closeInstructorChangeActionSheet = () => {
    InstructorChangeModalRef.current?.close();
  };

  const closeReviewInstructorActionSheet = () => {
    InstructorChangeModalRef.current?.close();
  };

  return (
    <View className="rounded-xl bg-[#f5f5f5] p-4">
      {/* {!isChild && (
        <> */}
      <LinkItem
        title="Review Instructor"
        icon={<StarIcon fill="#0471af" />}
        onPress={openReviewInstructorSheet}
      />
      {/* <Divider size={16} /> */}
      {/* </>
      )} */}
      {/* <LinkItem
        title="Check-in with instructor"
        icon={<QRCodeIcon />}
        onPress={openQrCodeSheet}
      /> */}
      {!isChild && (
        <>
          {/* <Divider size={16} />
          <LinkItem
            title="Repeat the booking"
            icon={<CalendarIcon />}
            onPress={openRepeatBookingSheet}
          /> */}
          <Divider size={16} />
          <LinkItem
            title="Modify the booking"
            icon={<CalendarIcon />}
            onPress={openInstructorChangeSheet}
          />
          <Divider size={16} />
          <LinkItem title="Cancel Booking" icon={<CancelBookingIcon />} />
          {/* <RepeatBooking
            BottomSheetModalRef={RepeatBookingModalRef}
            handleSheetChanges={handleRepeatBookingSheetChanges}
            handleClose={closeRepeatBookingActionSheet}
          />
          <InstructorChange
            BottomSheetModalRef={InstructorChangeModalRef}
            handleSheetChanges={handleInstructorChangeSheetChanges}
            handleClose={closeInstructorChangeActionSheet}
          /> */}
        </>
      )}
      <ReviewInstructor
        BottomSheetModalRef={ReviewInstructorModalRef}
        handleSheetChanges={handleReviewInstructorSheetChanges}
        handleClose={closeReviewInstructorActionSheet}
        scheduleId={id}
      />
      <QrCodeSheet
        BottomSheetModalRef={QrCodeModalRef}
        handleSheetChanges={handleQrCodeSheetChanges}
        handleClose={closeQrCodeActionSheet}
      />
    </View>
  );
};

const ClassDetails = () => {
  return (
    <View className="gap-4">
      <InfoRow
        icon={<GroupsIcon />}
        title="Group session"
        subtitle="Class Type"
      />
      <InfoRow
        icon={<CalendarIcon />}
        title="10th of December"
        subtitle="Date"
      />
      <InfoRow
        icon={<ScheduleIcon />}
        title="Full Day Class"
        subtitle="8AM to 4PM"
      />
      <InfoRow icon={<RefugeIcon />} title="Refuge" subtitle="Meetup point" />
      <InfoRow
        icon={<CalendarIcon />}
        title="Booking Successful"
        subtitle="1321233242"
      />
      <InfoRow
        icon={<View className="size-6" />}
        title="Lesson Number"
        subtitle="1321233242"
        className="-mt-3"
      />
    </View>
  );
};

const InstructorNote = ({ note }: { note: string }) => {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleBottomSheetModalChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);
  // Function to open the ActionSheet
  const openBottomSheetModal = () => {
    BottomSheetModalRef.current?.present();
  };
  // Function to close the ActionSheet
  const closeBottomSheetModal = () => {
    BottomSheetModalRef.current?.close();
  };

  return (
    <View>
      <View className={`flex flex-row items-start justify-between`}>
        <Text className="text-black text-xl font-roboto-700 ">
          Instructor Note
        </Text>
        <Pressable className={``} onPress={openBottomSheetModal}>
          <EditIcon />
        </Pressable>
      </View>
      <View className="bg-[#f5f5f5] p-4 rounded-2xl mt-2">
        <Text>{note}</Text>
      </View>
      <InstructorNoteSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleBottomSheetModalChanges}
        handleClose={closeBottomSheetModal}
      />
    </View>
  );
};

const ClassSummaryScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const instructor = {
    name: "Charbel Doe",
    specialty: "Alpine Ski",
    avatarUrl: "https://avatarfiles.alphacoders.com/364/364538.png",
    languages: ["English", "French", "Arabic"],
    certifications: ["Certified Instructor"],
  };

  return (
    <>
      <ScreenHeader href="/booking" title="Class Summary" />
      <ScrollView className="p-4">
        <ActionButtons id={id} />
        <Divider size={32} />
        <ClassDetails />
        <Divider size={32} />
        <InstructorNote note="I have a knee injury, i need to take frequent breaks" />
        <Divider size={32} />
        <InstructorProfile instructor={instructor} />
        <View className="my-4" />
      </ScrollView>
    </>
  );
};

export default ClassSummaryScreen;
