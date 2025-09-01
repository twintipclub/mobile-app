import { View } from "react-native";
import { Divider } from "react-native-paper";
import ArrowPressable from "../common/ArrowPressable";
import { IosShareIcon, ReservationIcon } from "@/constants/icons";

type ShareLoginLinkProps = {
  qrToken: string | null;
  handleScanToShare: () => void;
  shareAccountLink: () => void;
};

export default function ShareLoginLink({
  qrToken,
  handleScanToShare,
  shareAccountLink,
}: ShareLoginLinkProps) {
  return (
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
  );
}
