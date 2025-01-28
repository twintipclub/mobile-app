import React, { RefObject, useState } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import SheetHeader from "@/components/booking/checkout/Modals/InstructorChange/SheetHeader";
import Avatar from "@/components/common/Avatar";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import TwinButton from "@/components/common/TwinButton";
import LinkItem from "@/components/home/LinkItem";
import { profileImage } from "@/constants/assets";
import { CancelBookingIcon, PhoneIcon, SyncAltIcon } from "@/constants/icons";

interface RepeatBookingSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

const InstructorChange: React.FC<RepeatBookingSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const timingOptions = ["Next Week", "2 Weeks", "1 Month"];
  const [selectedTiming, setSelectedTiming] = useState<string | null>(null);

  const handleTimingPress = (option: string) => {
    // If the selected option is already selected, unselect it
    // Otherwise, select the new option
    setSelectedTiming((prevTiming) => (prevTiming === option ? null : option));
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      <Text className="text-center text-[32px] font-bold font-['Roboto']">
        Instructor Change
      </Text>

      <View className={`flex flex-row justify-between items-center mt-8 px-4`}>
        <View className={`flex justify-center items-center gap-4`}>
          <Avatar uri={profileImage} />
          <Text className="text-center font-semibold tracking-tight">
            Charbel Doe
          </Text>
          <Text className="text-center text-[#979797] text-sm font-normal tracking-tight">
            Alpine Ski
          </Text>
        </View>
        <View>
          <SyncAltIcon />
        </View>
        <View className={`gap-4`}>
          <Avatar uri={profileImage} />
          <Text className="text-center font-semibold tracking-tight">
            Jane Doe
          </Text>
          <Text className="text-center text-[#979797] text-sm font-normal tracking-tight">
            Alpine Ski
          </Text>
        </View>
      </View>

      <View className={`p-4 bg-neutral-100 rounded-xl my-8`}>
        <Text className={`mb-4`}>
          Unfortunately your instructor is no longer available. Your new
          instructor will be <Text className={`font-bold`}>Jane Doe.</Text>
        </Text>

        <Text className="text-black text-lg font-bold font-['Roboto'] tracking-tight">
          Not happy, you can:
        </Text>
        <View className={`mt-4`}>
          <LinkItem title={"Contact us"} icon={<PhoneIcon />} />
          <Divider size={16} />
          <LinkItem
            title={"Cancel your booking"}
            icon={<CancelBookingIcon />}
          />
        </View>
      </View>

      <View className="mt-auto">
        <TwinButton onPress={handleClose}>Got it</TwinButton>
      </View>
    </ActionSheet>
  );
};

export default InstructorChange;
