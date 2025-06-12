import React, { RefObject } from "react";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import SheetHeader from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/SheetHeader";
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

export const StudentsSheet: React.FC<ChangeAccountSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["68%"]}
    >
      <SheetHeader onClose={handleClose} />
      <View className={`mt-4 p-4`}>
        <StudentsCheckList childrenData={childrenData} />
        {/* <Divider size={12} />
        <StudentsCheckList childrenData={childrenData} /> */}
      </View>
    </ActionSheet>
  );
};

const childrenData: Partial<ChildUser>[] = accountData.map((account) => ({
  id: Math.floor(Math.random() * 1000), // Fallback ID for demo purposes
  firstName: account.name.split(" ")[0],
  lastName: account.name.split(" ")[1],
  avatar: account.profileImage,
  level: account.level,
}));
