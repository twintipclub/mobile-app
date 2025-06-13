import React, { useCallback, useRef } from "react";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Divider from "@/components/common/Divider";
import { accountData } from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet";
import HomeSection from "@/components/home/HomeSection";
import LinkItem from "@/components/home/LinkItem";
import { StudentsCheckList } from "@/components/home/sections/(teacher)/StudentsCheckList";
import { StudentsSheet } from "@/components/home/sections/(teacher)/StudentsSheet";

export const StudentsAttending = () => {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
  };

  return (
    <HomeSection
      title="Students attending"
      subtitle="Learn about your students and check them in"
    >
      <View className="mt-4 rounded-2xl bg-white p-4">
        <StudentsCheckList childrenData={childrenData} />
        <Divider size={12} />
        <LinkItem title="View All 8 Students" onPress={openActionSheet} />
      </View>
      <StudentsSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
      />
    </HomeSection>
  );
};

const childrenData: Partial<ChildUser>[] = accountData.map((account) => ({
  id: Math.floor(Math.random() * 1000), // Fallback ID for demo purposes
  firstName: account.name.split(" ")[0],
  lastName: account.name.split(" ")[1],
  avatar: account.profileImage,
  level: account.level,
}));
