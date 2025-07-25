import { useEffect, useMemo, useState } from "react";
import { Share } from "react-native";
import { createQueryString } from "@/lib/updateTheQueryParams";
import Toast from "react-native-root-toast";
import { createQRLoginToken } from "@/services/QR-Login/createQRLoginToken";
import { useApiMutation } from "@/hooks/useApiMutation";
import { APK_URL } from "@/constants/constants";

export const useChildLogin = (id?: string, firstName?: string) => {
  const [qrToken, setQrToken] = useState<string | null>(null);
  const { mutate } = useApiMutation({
    mutationKey: ["createQRLoginToken"],
    mutationFn: createQRLoginToken,
  });
  const loginUrl = useMemo(() => {
    const params = createQueryString({
      token: qrToken,
    });
    return `${APK_URL}?${params}`;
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

  return {
    loginUrl,
    shareAccountLink,
    qrToken,
  };
};
