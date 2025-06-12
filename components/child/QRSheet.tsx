import { ForwardedRef, forwardRef } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import QRCode from "react-native-qrcode-svg";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Button from "../ui/Button";
import { CalendarIcon, ShareAccountIcon } from "@/constants/icons";

interface Props {
  firstName: string;
  link: string;
}

export default forwardRef(function QRSheet(
  { firstName, link }: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  return (
    <ActionSheet
      BottomSheetModalRef={ref}
      handleSheetChanges={() => {}}
      snapPoints={["95%", "100%"]}
    >
      <View className="mb-6 mt-10 items-center">
        {/* <QRCodeImage /> */}
        <QRCode value={link} size={265} color="#0471AF" />
      </View>

      <Text className="mb-8 text-center text-[32px] font-roboto-700 font-bold leading-[37.5px]">
        Scan the QR code
      </Text>

      <View className="gap-4 px-9 py-4 mb-8 bg-[#F5F5F5] rounded-xl">
        <Text className="text-base font-roboto-400 leading-[18.75px]">
          {firstName} should scan the QR code with their phone camera, to be
          able to login to their supervised account
        </Text>
        <View className="flex-row gap-2">
          <CalendarIcon />
          <View className="flex-1 gap-1">
            <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
              Keep track of their schedule
            </Text>
            <Text className="text-base font-roboto-400 leading-[18.75px]">
              {firstName} will be able to keep track of their next ski sessions
            </Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <ShareAccountIcon />
          <View className="flex-1 gap-1">
            <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
              Keep track of their progress
            </Text>
            <Text className="text-base font-roboto-400 leading-[18.75px]">
              {firstName} will be able to keep track of their progress and level
            </Text>
          </View>
        </View>
      </View>

      <Button
        onPress={() => ref?.current?.dismiss()}
        mode="text"
        containerClassName="bg-transparent"
      >
        Not now
      </Button>
    </ActionSheet>
  );
});
