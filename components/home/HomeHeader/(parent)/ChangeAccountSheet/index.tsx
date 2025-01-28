import React, { RefObject } from "react";
import { router } from "expo-router";
import { FlatList, Pressable, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import AccountCard from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/AccountCard";
import SheetHeader from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/SheetHeader";
import LinkItem from "@/components/home/LinkItem";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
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
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(
    ["children"],
    getChildren(user?.id as number),
  );

  const renderAccountCard = ({ item }: { item: Partial<ChildUser> }) => (
    <Pressable onPress={handleClose}>
      <AccountCard
        profileImage={item.avatar?.thumbnail || item.avatar?.original || ""}
        name={`${item.firstName} ${item.lastName}`}
        level={item.level || 9}
      />
    </Pressable>
  );

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["46%", "60%", "100%"]}
    >
      <SheetHeader onClose={handleClose} />

      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4`}>
        {!isLoading && !isError && data?.length !== 0 && (
          <>
            <FlatList
              data={data}
              renderItem={renderAccountCard}
              keyExtractor={(item, index) => index.toString()}
              ItemSeparatorComponent={() => <Divider size={12} />}
            />
            <Divider size={12} />
            <Pressable onPress={handleClose}>
              <LinkItem
                icon={<PlusIcon />}
                title={"Add Child Account"}
                onPress={() => {
                  router.push("/child/create-account");
                  handleClose();
                }}
              />
            </Pressable>
          </>
        )}
        {isLoading && <Loading className="flex-initial" />}
        {isError && <Error goBackText="" containerClassName="flex-initial" />}
        {!data ||
          (data?.length === 0 && (
            <NoData
              text="No Children Found"
              goBackText=""
              containerClassName="flex-initial"
            />
          ))}
      </View>
    </ActionSheet>
  );
};

export default ChangeAccountSheet;
