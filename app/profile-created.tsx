import React from "react";
import { useRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button, IconButton } from "react-native-paper";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import CreateAccountActionSheet from "@/components/child/CreateAccountActionSheet";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import { useUser } from "@/store/user-context";
import {
  ChildAccountIcon,
  CloseIcon, // ProfilePrimaryIcon,
  ReservationIcon,
  TaskCompletedIcon,
} from "@/constants/icons";

export default function ProfileCreated() {
  const { user } = useUser();
  const createChildAccountRef = useRef<BottomSheetModalMethods>(null);

  const handleClose = () => {
    router.push({ pathname: "/home" });
  };

  const handleGoBooking = () => {
    router.push({ pathname: "/booking" });
  };

  // const handleGoProfile = () => {
  //   router.push({ pathname: "/profile" });
  // };

  const handleGoHome = () => {
    router.push({ pathname: "/home" });
  };

  const handleCreateChildAccount = () => {
    createChildAccountRef.current?.present();
  };

  return (
    <>
      <ScreenContainer className="justify-between bg-white">
        <View className="flex-row justify-end">
          {user?.role === "user" && (
            <IconButton icon={() => <CloseIcon />} onPress={handleClose} />
          )}
        </View>

        <View className="gap-8 grow justify-center">
          <View className="flex items-center">
            <TaskCompletedIcon />
            <Text className="mt-6 text-center text-4xl font-roboto-700 font-bold !leading-[37.5px]">
              Profile Created successfully
            </Text>
          </View>

          {user?.role === "user" && (
            <View className="rounded-xl bg-[#f5f5f5]">
              <ArrowPressable
                onPress={handleCreateChildAccount}
                Icon={<ChildAccountIcon />}
                text="Create a child account"
                className="bg-[#f5f5f5]"
              />

              <Divider className="mx-4" />

              <ArrowPressable
                onPress={handleGoBooking}
                Icon={<ReservationIcon />}
                text="Reserve your first session"
                className="bg-[#f5f5f5]"
              />

              {/* <Divider className="mx-4" />

              <ArrowPressable
                onPress={handleGoProfile}
                Icon={<ProfilePrimaryIcon />}
                text="Complete your profile"
                className="bg-[#f5f5f5]"
              /> */}
            </View>
          )}

          {user?.role === "coach" && (
            <Text className="text-base font-roboto-400 leading-[18.75px] bg-[#F5F5F5] py-4 px-9 rounded-xl">
              Please wait for our email confirming your profile to proceed
            </Text>
          )}
        </View>

        <View>
          {user?.role === "user" && (
            <View>
              <Button
                mode="contained"
                contentStyle={{ height: 56 }}
                theme={{ roundness: 100 }}
                onPress={handleGoHome}
              >
                GO To Home
              </Button>
              <CreateAccountActionSheet ref={createChildAccountRef} />
            </View>
          )}
        </View>
      </ScreenContainer>
    </>
  );
}
