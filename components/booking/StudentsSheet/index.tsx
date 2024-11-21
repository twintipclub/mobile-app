import React, { RefObject } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import AccountCard from "@/components/booking/StudentsSheet/AccountCard";
import SheetHeader from "@/components/booking/StudentsSheet/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import { StudentsCheckList } from "@/components/home/sections/(teacher)/StudentsCheckList";

interface ChangeAccountSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

export const accountData = [
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "John Doe",
    level: "9",
  },
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "Jane Doe",
    level: "7",
  },
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "Sam Smith",
    level: "5",
  },
];

const ChangeAccountSheet: React.FC<ChangeAccountSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const renderAccountCard = ({ item }: { item: (typeof accountData)[0] }) => (
    <Pressable onPress={handleClose}>
      <AccountCard
        profileImage={item.profileImage}
        name={item.name}
        level={item.level}
      />
    </Pressable>
  );

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      <Text className="pt-4 text-base font-roboto-400 font-normal tracking-tight text-[#979797]">
        If you aim to book for students in a group make sure they are of similar
        level, or else you won’t find availabilities.
      </Text>
      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4`}>
        <StudentsCheckList />
      </View>
    </ActionSheet>
  );
};

export default ChangeAccountSheet;
