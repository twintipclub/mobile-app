import React, { useCallback, useRef } from "react";
import { Link } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingSchedule from "@/components/home/HomeHeader/(parent)/BookingSchedule";
import GradientBackground from "@/components/home/HomeHeader/(parent)/GradientBackground";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import SessionCard from "@/components/home/HomeHeader/(parent)/SessionCard";
import LinkItem from "@/components/home/LinkItem";
import ProfileProgress from "@/components/home/ProfileProgress/ProfileProgress";
import HeaderSection from "@/components/home/ProfileProgress/parts/HeaderSection";
import { profileImage } from "@/constants/assets";
import {
  CalendarIcon,
  GroupSessionIcon,
  PebbleIcon,
  PrivateSessionIcon,
  QRCodeIcon,
} from "@/constants/icons";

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
        <Pressable className={`p-4`}>
          <PebbleIcon />
        </Pressable>
        <ProfileProgress
          name="John Doe"
          pointsLeft={500}
          level={9}
          profileImage={profileImage}
          progress={0.9}
        />
      </GradientBackground>
      <View
        className="flex flex-row items-center justify-center gap-4 p-4"
        style={{ transform: [{ translateY: -120 }], marginBottom: -120 }}
      >
        <SessionCard
          icon={<GroupSessionIcon />}
          title="Group Session"
          description="Book your next group session"
          onPress={() => console.log("Booking now")}
        />
        <SessionCard
          icon={<PrivateSessionIcon />}
          title="Private Session"
          description="Book your next private session"
          onPress={() => console.log("Booking now")}
        />
      </View>
    </>
  );

  const BookedHomeHeader = () => (
    <>
      <GradientBackground>
        <View className="flex flex-row items-center justify-between p-4">
          <View className="flex-1">
            <HeaderSection
              name="John Doe"
              profileImage={profileImage}
              color="#000"
            />
          </View>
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
        <LinkItem title="Modify Booking" icon={<CalendarIcon />} />
        <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
        <LinkItem
          title="Check-in with instructor"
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

  return booked ? <BookedHomeHeader /> : <UnBookedHomeHeader />;
};
