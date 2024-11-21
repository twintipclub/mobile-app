import React, { RefObject } from "react";
import { FlatList, Pressable, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import AccountCard from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/AccountCard";
import SheetHeader from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/SheetHeader";
import LinkItem from "@/components/home/LinkItem";
import { PlusIcon } from "@/constants/icons";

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
      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4`}>
        <FlatList
          data={accountData}
          renderItem={renderAccountCard}
          keyExtractor={(item, index) => index.toString()}
          ItemSeparatorComponent={() => <Divider size={12} />}
        />
        <Divider size={12} />
        <Pressable onPress={handleClose}>
          <LinkItem icon={<PlusIcon />} title={"Add Child Account"} />
        </Pressable>
      </View>
    </ActionSheet>
  );
};

export default ChangeAccountSheet;
