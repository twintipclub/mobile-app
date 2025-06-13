import React, { useCallback, useRef } from "react";
import { Link, router } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingSchedule from "@/components/home/HomeHeader/(parent)/BookingSchedule";
import GradientBackground from "@/components/home/HomeHeader/(parent)/GradientBackground";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import SessionCard from "@/components/home/HomeHeader/(parent)/SessionCard";
import LinkItem from "@/components/home/LinkItem";
import ProfileProgress from "@/components/home/ProfileProgress/ProfileProgress";
import HeaderSection from "@/components/home/ProfileProgress/parts/HeaderSection";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import { getACtiveBooking } from "@/services/booking/getActiveBooking";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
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
  const { user, userStatus } = useUser();
  const { width } = useWindowDimensions();
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const { setBookingType, setIsModifying } = useBooking();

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

  const { data, isLoading, isError } = useApiQuery(
    ["active-booking"],
    getACtiveBooking,
  );
  console.log("Active Booking Data:", data);

  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  //  if (!data || data.length === 0) return <NoData />;

  const UnBookedHomeHeader = () => (
    <>
      <GradientBackground>
        <Link href={"/notifications"} className="p-4">
          <PebbleIcon />
        </Link>
        <ProfileProgress
          name={`${user?.firstName} ${user?.lastName}`}
          pointsLeft={user?.level?.pointsToNextLevel || 500}
          level={user?.level?.rank || 9}
          profileImage={getAvatarImage(user?.avatar)}
          progress={user?.level?.progress || 0.9}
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
          onPress={() => {
            router.push("/booking");
            setBookingType("Group");
          }}
        />
        <SessionCard
          icon={<PrivateSessionIcon />}
          title="Private Session"
          description="Book your next private session"
          onPress={() => {
            router.push("/booking");
            setBookingType("Private");
          }}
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
              name={`${user?.firstName} ${user?.lastName}`}
              profileImage={getAvatarImage(user?.avatar)}
              color="#000"
            />
          </View>
          <Link href={"/notifications"}>
            <PebbleIcon />
          </Link>
        </View>

        {/* active Booking  */}
        <View
          className="mx-4"
          style={{ transform: [{ translateY: -65 }], width: width - 28 }}
        >
          {data && (
            <BookingSchedule
              activeBooking={data[0]}
              isFuture={userStatus !== "review"}
            />
          )}
        </View>
      </GradientBackground>

      <View
        className="mx-4 rounded-xl bg-white p-4 mt-5"
        style={{ transform: [{ translateY: -50 }], marginBottom: -40 }}
      >
        <LinkItem
          title="Modify Booking"
          icon={<CalendarIcon />}
          onPress={() => {
            setIsModifying(true);
            router.push("/booking");
          }}
        />
        {/* <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} /> */}
        {/* <LinkItem
          title="Check-in with instructor"
          icon={<QRCodeIcon />}
          onPress={openActionSheet}
        />
        <QrCodeSheet
          BottomSheetModalRef={BottomSheetModalRef}
          handleSheetChanges={handleSheetChanges}
          handleClose={closeActionSheet}
        /> */}
      </View>
    </>
  );

  return booked ? <BookedHomeHeader /> : <UnBookedHomeHeader />;
};
