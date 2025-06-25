import { useEffect, useMemo, useRef, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Share, Text, View } from "react-native";
import { IconButton } from "react-native-paper";
import { createQueryString } from "@/lib/updateTheQueryParams";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
// import * as Linking from "expo-linking";
import Toast from "react-native-root-toast";
import QRSheet from "@/components/child/QRSheet";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import Button from "@/components/ui/Button";
import { createQRLoginToken } from "@/services/QR-Login/createQRLoginToken";
import { useApiMutation } from "@/hooks/useApiMutation";
import { APK_URL } from "@/constants/constants";
import {
  CloseIcon,
  IosShareIcon,
  ReservationIcon,
  TaskCompletedIcon,
} from "@/constants/icons";

export default function ProfileCreated() {
  const { id, firstName } = useLocalSearchParams<{
    id: string;
    firstName: string;
  }>();
  const qrCodeRef = useRef<BottomSheetModalMethods>(null);
  const [qrToken, setQrToken] = useState<string | null>(null);
  const { mutate } = useApiMutation({
    mutationKey: ["createQRLoginToken"],
    mutationFn: createQRLoginToken,
  });
  const loginUrl = useMemo(() => {
    const params = createQueryString({
      token: qrToken,
    });
    return `${APK_URL}/?${params}`;
  }, [qrToken]);

  useEffect(() => {
    if (id) {
      mutate(
        {
          childId: id,
        },
        {
          onSuccess: (data) => {
            console.log(
              "QR Login Token created successfully:",
              data.data.token,
            );
            setQrToken(data.data.token);
            console.log("new token for the child", data.data.token);
          },
          onError: (error) => {
            Toast.show(
              "Something went wrong while creating QR, please try again later",
              {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "red",
                textColor: "white",
              },
            );
            console.error("Error creating QR Login Token:", error);
          },
        },
      );
    }
  }, [id, mutate]);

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

  const shareAccountLink = async () => {
    try {
      if (!qrToken) {
        Toast.show("User Token is not available yet.", {
          duration: Toast.durations.LONG,
          position: Toast.positions.BOTTOM,
          backgroundColor: "red",
          textColor: "white",
        });
        return;
      }

      const result = await Share.share({
        title: `${firstName}'s Account Link`,
        message: `Hey, check out ${firstName}'s account in the app: 
        ${loginUrl}`,
        url: `${loginUrl}`,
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
            onPress={
              qrToken
                ? () => {
                    handleScanToShare();
                  }
                : () => {}
            }
            Icon={<ReservationIcon />}
            text="Scan to share"
            className={`bg-[#f5f5f5] ${!qrToken ? "opacity-50" : ""}`}
          />

          <Divider className="mx-4" />

          <ArrowPressable
            onPress={
              qrToken
                ? () => {
                    shareAccountLink();
                  }
                : () => {}
            }
            Icon={<IosShareIcon />}
            text="Share account link"
            className={`bg-[#f5f5f5] ${!qrToken ? "opacity-50" : ""}`}
          />
        </View>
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
