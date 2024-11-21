import { useRef } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Share, Text, View } from "react-native";
import { Button, IconButton } from "react-native-paper";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import QRSheet from "@/components/child/QRSheet";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import {
  CloseIcon,
  ProfilePrimaryIcon,
  ReservationIcon,
  TaskCompletedIcon,
} from "@/constants/icons";

interface Props {}

export default function profileCreated({}: Props) {
  const { childId, firstName } = useLocalSearchParams<{
    childId: string;
    firstName: string;
  }>();
  const qrCodeRef = useRef<BottomSheetModalMethods>(null);

  const handleClose = () => {
    router.push("/home");
  };

  const handleScanToShare = () => {
    qrCodeRef.current?.present();
  };

  const handleGoHome = () => {
    router.push("/home");
  };

  const handleCreateAntherChild = () => {
    router.push("/child/create-account");
  };

  const shareAccountLink = async () => {
    try {
      const result = await Share.share({
        message: "Hey, check out my account: https://example.com/account/12345",
        url: "https://example.com/account/12345",
      });

      if (result.action === Share.sharedAction) {
        console.log("Link shared successfully");
      } else if (result.action === Share.dismissedAction) {
        console.log("Share dismissed");
      }
    } catch (error) {
      console.error("Error sharing the link:", error);
    }
  };

  return (
    <>
      <ScreenContainer className="justify-between">
        <View className="flex-row justify-end">
          <IconButton icon={() => <CloseIcon />} onPress={handleClose} />
        </View>

        <View className="gap-8">
          <View className="flex items-center">
            <TaskCompletedIcon />
            <Text className="mt-6 text-center text-4xl font-roboto-700 font-bold !leading-[37.5px]">
              {firstName}’s Account Created successfully
            </Text>
          </View>

          <View className="rounded-xl bg-[#f5f5f5]">
            <ArrowPressable
              onPress={handleScanToShare}
              Icon={<ReservationIcon />}
              text="Scan to share"
              className="bg-[#f5f5f5]"
            />

            <Divider className="mx-4" />

            <ArrowPressable
              onPress={shareAccountLink}
              Icon={<ProfilePrimaryIcon />}
              text="Share account link"
              className="bg-[#f5f5f5]"
            />
          </View>
        </View>

        <View className="gap-4">
          <Button
            mode="contained"
            contentStyle={{ height: 56 }}
            theme={{ roundness: 100 }}
            onPress={handleGoHome}
          >
            Go to home page
          </Button>
          <Button
            mode="outlined"
            contentStyle={{ height: 56 }}
            theme={{ roundness: 100 }}
            onPress={handleCreateAntherChild}
          >
            Add another child
          </Button>
        </View>
      </ScreenContainer>
      <QRSheet ref={qrCodeRef} firstName={firstName} />
    </>
  );
}
