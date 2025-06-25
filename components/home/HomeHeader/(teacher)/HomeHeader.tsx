import React, { useCallback, useRef, useState } from "react";
import { Link, router } from "expo-router";
import { Modal, Text, View, useWindowDimensions } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingSchedule from "@/components/home/HomeHeader/(teacher)/BookingSchedule";
import GradientBackground from "@/components/home/HomeHeader/(teacher)/GradientBackground";
import QrCodeScanner from "@/components/home/HomeHeader/(teacher)/QrCodeScanner";
import LinkItem from "@/components/home/LinkItem";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import QrCodeSheet from "../(teacher)/QrCodeSheet";
import { getACtiveBooking } from "@/services/booking/getActiveBooking";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import {
  CalendarIcon,
  PebbleIcon,
  QRCodeIcon,
  SocialLeaderboardIcon,
} from "@/constants/icons";

interface HomeHeaderProps {
  booked?: boolean;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ booked }) => {
  const { width } = useWindowDimensions();
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const QrCodeModalRef = useRef<BottomSheetModalMethods>(null);
  const { userStatus } = useUser();
  const [scannerVisible, setScannerVisible] = useState(false);

  const openQrCodeSheet = () => {
    QrCodeModalRef.current?.present();
  };
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  const navigateToCertifications = () => {
    router.push("/user/certifications");
  };

  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
  };

  const openScanner = () => {
    setScannerVisible(true);
  };

  const closeScanner = () => {
    setScannerVisible(false);
  };

  // const { data, isLoading, isError } = useApiQuery(
  //   ["active-booking"],
  //   getACtiveBooking,
  // );

  // if (isLoading) return <Loading />;
  // if (isError) return <Error />;

  //  if (!data || data.length === 0) return <NoData />;

  const teacherActiveBooking = {
    id: "1",
    day: "Tomorrow",
    startTime: "08:00 AM",
    endTime: "12:00 PM",
    meetPoint: "Location",
    instructor: "VanPersi",
    type: "Private",
    numberOfStudents: "5",
  };

  const UnBookedHomeHeader = () => (
    <>
      <GradientBackground>
        <View className="p-4">
          <Link href={"/notifications"}>
            <PebbleIcon />
          </Link>
        </View>
        <View className={`mb-20 ml-4 self-start`}>
          <Text
            className={`text-2xl font-roboto-700 font-bold tracking-tight text-white`}
          >
            Steps to complete
          </Text>
          <Text
            className={`text-lg font-roboto-400 tracking-tight text-[#979797]`}
          >
            What you need to do to begin
          </Text>
        </View>
      </GradientBackground>
      <View
        className="mx-4 rounded-xl bg-white p-4"
        style={{ transform: [{ translateY: -50 }], marginBottom: -40 }}
      >
        <LinkItem
          title="Manage your schedule"
          icon={<CalendarIcon />}
          onPress={() => router.push("/booking/availability/add")}
        />
        <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
        <LinkItem
          title="Submit your certificates"
          icon={<SocialLeaderboardIcon />}
          onPress={navigateToCertifications}
        />
        {/* <QrCodeSheet
          BottomSheetModalRef={BottomSheetModalRef}
          handleSheetChanges={handleSheetChanges}
          handleClose={closeActionSheet}
        /> */}
      </View>
    </>
  );

  const BookedHomeHeader = () => (
    <>
      <GradientBackground>
        <View className="p-4">
          <Link href={"/notifications"}>
            <PebbleIcon />
          </Link>
        </View>
        <View
          className="mx-4"
          style={{
            transform: [{ translateY: userStatus !== "review" ? -65 : 90 }],
            width: width - 28,
          }}
        >
          {teacherActiveBooking && (
            <BookingSchedule
              activeBooking={teacherActiveBooking}
              isFuture={userStatus !== "review"}
            />
          )}
        </View>
      </GradientBackground>
      {userStatus !== "review" && (
        <View
          className="mx-4 rounded-xl bg-white p-4 mt-5"
          style={{ transform: [{ translateY: -50 }], marginBottom: -40 }}
        >
          {/* <LinkItem
            title="Check-in Students"
            icon={<QRCodeIcon />}
            onPress={openScanner}
          /> */}

          <LinkItem
            title="Check-in with instructor"
            icon={<QRCodeIcon />}
            onPress={openQrCodeSheet}
          />

          <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
          <LinkItem title="Modify Booking" icon={<CalendarIcon />} />
          <QrCodeSheet
            BottomSheetModalRef={QrCodeModalRef}
            handleSheetChanges={handleSheetChanges}
            handleClose={closeActionSheet}
          />
        </View>
      )}
    </>
  );

  return (
    <>
      {booked ? <BookedHomeHeader /> : <UnBookedHomeHeader />}
      <Modal visible={scannerVisible} animationType="slide">
        <QrCodeScanner onClose={closeScanner} />
      </Modal>
    </>
  );
};
