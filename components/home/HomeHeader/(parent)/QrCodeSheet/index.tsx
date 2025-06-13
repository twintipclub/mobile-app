import React, { RefObject } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import QRCode from "react-native-qrcode-svg";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import SheetHeader from "@/components/home/HomeHeader/(parent)/QrCodeSheet/SheetHeader";
import QRCodeImage from "@/assets/images/qrcode.svg";

interface QrCodeSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  link: string;
}

const QrCodeSheet: React.FC<QrCodeSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  link,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["70%"]}
    >
      <SheetHeader onClose={handleClose} />
      <View className={`mb-6 items-center`}>
        <Text className={`text-4xl font-roboto-700 font-bold text-black`}>
          John Doe
        </Text>
      </View>
      <View className={`mb-8 items-center`}>
        <QRCode value={link} size={265} color="#0471AF" />
      </View>
      <View className={`rounded-xl bg-[#f5f5f5] p-4`}>
        <Text className="text-base font-roboto-500 font-medium text-black">
          Present your QR code to your instructor to get you checked in before
          you start your session
        </Text>
      </View>
    </ActionSheet>
  );
};

export default QrCodeSheet;
