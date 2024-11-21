import React, { useCallback, useRef } from "react";
import { Link } from "expo-router";
import { Text, View, useWindowDimensions } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingSchedule from "@/components/home/HomeHeader/(parent)/BookingSchedule";
import GradientBackground from "@/components/home/HomeHeader/(parent)/GradientBackground";
import LinkItem from "@/components/home/LinkItem";
import QrCodeSheet from "../(parent)/QrCodeSheet";
import { CalendarIcon, PebbleIcon, QRCodeIcon } from "@/constants/icons";

interface HomeHeaderProps {
  booked?: boolean;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ booked }) => {
  const { width } = useWindowDimensions();
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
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
        <LinkItem title="Manage your schedule" icon={<CalendarIcon />} />
        <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
        <LinkItem
          title="Submit your certificates"
          icon={<QRCodeIcon />}
          onPress={openActionSheet}
        />
        <QrCodeSheet
          BottomSheetModalRef={BottomSheetModalRef}
          handleSheetChanges={handleSheetChanges}
          handleClose={closeActionSheet}
        />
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
          style={{ transform: [{ translateY: -65 }], width: width - 28 }}
        >
          <BookingSchedule />
        </View>
      </GradientBackground>
      <View
        className="mx-4 rounded-xl bg-white p-4"
        style={{ transform: [{ translateY: -50 }], marginBottom: -40 }}
      >
        <LinkItem title="Check-in Students" icon={<QRCodeIcon />} />
        <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
        <LinkItem
          title="Modify Booking"
          icon={<CalendarIcon />}
          onPress={openActionSheet}
        />
        <QrCodeSheet
          BottomSheetModalRef={BottomSheetModalRef}
          handleSheetChanges={handleSheetChanges}
          handleClose={closeActionSheet}
        />
      </View>
    </>
  );

  return booked ? <BookedHomeHeader /> : <UnBookedHomeHeader />;
};
