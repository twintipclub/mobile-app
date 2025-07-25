import { useRef } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { IconButton } from "react-native-paper";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
// import * as Linking from "expo-linking";
import QRSheet from "@/components/child/QRSheet";
import ShareLoginLink from "@/components/child/ShareLoginLink";
import ScreenContainer from "@/components/common/ScreenContainer";
import Button from "@/components/ui/Button";
import { useChildLogin } from "@/hooks/useChildLogin";
import { CloseIcon, TaskCompletedIcon } from "@/constants/icons";

export default function ProfileCreated() {
  const { id, firstName } = useLocalSearchParams<{
    id: string;
    firstName: string;
  }>();
  const qrCodeRef = useRef<BottomSheetModalMethods>(null);
  const { loginUrl, shareAccountLink, qrToken } = useChildLogin(id, firstName);

  const handleClose = () => {
    router.push("/home");
  };

  const handleGoHome = () => {
    router.push("/home");
  };

  const handleCreateAntherChild = () => {
    router.push("/child/create-account");
  };

  const handleScanToShare = () => {
    qrCodeRef.current?.present();
  };

  return (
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

        <ShareLoginLink
          qrToken={qrToken}
          handleScanToShare={handleScanToShare}
          shareAccountLink={shareAccountLink}
        />
      </View>

      <View className="gap-4">
        <QRSheet link={loginUrl} ref={qrCodeRef} firstName={firstName} />
        <Button
          mode="contained"
          containerClassName="bg-primary-500"
          onPress={handleGoHome}
        >
          Go to home page
        </Button>
        <Button
          mode="outlined"
          textColor="#000"
          containerClassName="bg-transparent"
          onPress={handleCreateAntherChild}
        >
          Add another child
        </Button>
      </View>
    </ScreenContainer>
  );
}
