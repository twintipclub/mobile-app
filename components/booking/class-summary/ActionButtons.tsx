import { useCallback, useRef } from "react";
import { Href, router } from "expo-router";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useQueryClient } from "@tanstack/react-query";
import * as Linking from "expo-linking";
import Toast from "react-native-root-toast";
import Divider from "@/components/common/Divider";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import LinkItem from "@/components/home/LinkItem";
import ReviewInstructor from "../checkout/Modals/ReviewInstructor/ReviewInstructor";
import { deleteScheduledSlot } from "@/services/booking/deleteScheduledSlot";
import { getSessionById } from "@/services/booking/getSessionById";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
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
  const { setIsModifying } = useBooking();
  const queryClient = useQueryClient();
  const deleteScheduleMutate = useApiMutation({
    mutationKey: ["delete-Scheduled-Slot"],
    mutationFn: deleteScheduledSlot,
  });

  const deleteScheduleSlot = (scheduleId: string | number) => {
    console.log("deleted schedule  ", scheduleId);

    deleteScheduleMutate.mutate(
      {
        scheduleId: scheduleId,
      },
      {
        onError: (error) => {
          console.log("some thing went wrong in deleting slot", error);
        },
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["bookable-slots"],
          });
          console.log("deleted successfully");
          Toast.show("deleted successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
        },
      },
    );
  };

  const { data } = useApiQuery(
    ["get-session-by-id", scheduleId],
    getSessionById(scheduleId),
  );

  // console.log("data of session from action buttons", data);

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
      </>
      {/* )} */}
      {isFutureSession && (
        <>
          <Divider size={16} />
          <LinkItem
            title="Check-in with instructor"
            icon={<QRCodeIcon />}
            onPress={openQrCodeSheet}
          />
        </>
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
            onPress={() => {
              openInstructorChangeSheet();
              setIsModifying(true);
              // router.push("/booking");
              router.push({
                pathname: "/booking",
                params: {
                  modifyScheduleId: data?.id,
                  modifyDate: data?.date,
                  modifySlotId: data?.slotId,
                  modifyType: data?.type,
                  modifyStartTime: data?.startTime,
                  modifyEndTime: data?.endTime,
                },
              });
            }}
          />
          <Divider size={16} />
          <LinkItem
            title="Cancel Booking"
            icon={<CancelBookingIcon />}
            onPress={() => deleteScheduleSlot(scheduleId)}
          />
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
