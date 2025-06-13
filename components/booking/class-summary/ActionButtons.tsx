import { useCallback, useRef } from "react";
import { Href, router } from "expo-router";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import * as Linking from "expo-linking";
import Divider from "@/components/common/Divider";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import LinkItem from "@/components/home/LinkItem";
import ReviewInstructor from "../checkout/Modals/ReviewInstructor/ReviewInstructor";
import { useUser } from "@/store/user-context";
import {
  CalendarIcon,
  CancelBookingIcon,
  QRCodeIcon,
  StarIcon,
} from "@/constants/icons";

type ActionButtonsProps = {
  scheduleId: string;
  isFutureSession?: boolean;
};

function ActionButtons({ scheduleId, isFutureSession }: ActionButtonsProps) {
  const { user } = useUser();
  const isChild = user?.role === "athlete";
  const QrCodeModalRef = useRef<BottomSheetModalMethods>(null);
  const RepeatBookingModalRef = useRef<BottomSheetModalMethods>(null);
  const InstructorChangeModalRef = useRef<BottomSheetModalMethods>(null);
  const ReviewInstructorModalRef = useRef<BottomSheetModalMethods>(null);
  const userCheckInLink = Linking.createURL("/booking/[id]", {
    queryParams: { id: scheduleId, scheduleId, userId: `${user?.id}` },
  });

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
    ReviewInstructorModalRef.current?.close();
  };

  return (
    <View className="rounded-xl bg-[#f5f5f5] p-4">
      {/* {!isFutureSession && ( */}
      <>
        <LinkItem
          title="Review Instructor"
          icon={<StarIcon fill="#0471af" />}
          onPress={openReviewInstructorSheet}
        />
        <Divider size={16} />
      </>
      {/* )} */}
      {isFutureSession && (
        <LinkItem
          title="Check-in with instructor"
          icon={<QRCodeIcon />}
          onPress={openQrCodeSheet}
        />
      )}
      {!isChild && isFutureSession && (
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
      {/* {!isFutureSession && ( */}
      <ReviewInstructor
        BottomSheetModalRef={ReviewInstructorModalRef}
        handleSheetChanges={handleReviewInstructorSheetChanges}
        handleClose={closeReviewInstructorActionSheet}
        scheduleId={scheduleId}
      />
      {/* )} */}
      {isFutureSession && (
        <QrCodeSheet
          BottomSheetModalRef={QrCodeModalRef}
          handleSheetChanges={handleQrCodeSheetChanges}
          handleClose={closeQrCodeActionSheet}
          link={userCheckInLink}
        />
      )}
    </View>
  );
}

export default ActionButtons;
