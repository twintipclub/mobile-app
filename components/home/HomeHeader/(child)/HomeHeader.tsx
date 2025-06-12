import React, { useCallback, useRef } from "react";
import { Link } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingSchedule from "@/components/home/HomeHeader/(parent)/BookingSchedule";
import GradientBackground from "@/components/home/HomeHeader/(parent)/GradientBackground";
import QrCodeSheet from "@/components/home/HomeHeader/(parent)/QrCodeSheet";
import LinkItem from "@/components/home/LinkItem";
import ProfileProgress from "@/components/home/ProfileProgress/ProfileProgress";
import HeaderSection from "@/components/home/ProfileProgress/parts/HeaderSection";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getACtiveBooking } from "@/services/booking/getActiveBooking";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { PebbleIcon, QRCodeIcon } from "@/constants/icons";

interface HomeHeaderProps {
  booked?: boolean;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ booked }) => {
  const { user } = useUser();
  const { width } = useWindowDimensions();
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const { data, isLoading, isError } = useApiQuery(
    ["active-booking"],
    getACtiveBooking,
  );

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  //  if (!data || data.length === 0) return <NoData />;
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
          name={`${user?.firstName} ${user?.lastName}`}
          pointsLeft={user?.level?.pointsToNextLevel || 500}
          level={user?.level?.rank || 9}
          profileImage={getAvatarImage(user?.avatar)}
          progress={user?.level?.progress || 0.9}
        />
      </GradientBackground>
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
        <View
          className="mx-4"
          style={{ transform: [{ translateY: -45 }], width: width - 28 }}
        >
          <BookingSchedule activeBooking={data[0]} isFuture />
        </View>
      </GradientBackground>
      {/* <View
        className="mx-4 rounded-xl bg-white p-4"
        style={{ transform: [{ translateY: -25 }], marginBottom: -20 }}
      >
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
      </View> */}
    </>
  );

  return booked ? <BookedHomeHeader /> : <UnBookedHomeHeader />;
};
