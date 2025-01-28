import React, { useCallback, useRef, useState } from "react";
import { Link } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { Checkbox } from "react-native-paper";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Divider from "@/components/common/Divider";
import { accountData } from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet";
import AccountCard from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/AccountCard";
import HomeSection from "@/components/home/HomeSection";
import ExpectedPayout from "@/components/home/sections/(teacher)/ExpectedPayout";
import SkillUpdateModal from "@/components/user/SkillUpdateModal/SkillUpdateModal";

export const StudentsReview = () => {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const [selectedAccounts, setSelectedAccounts] = useState<number[]>([]);
  const [currentSelectedIndex, setCurrentSelectedIndex] = useState<
    number | null
  >(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to handle account selection/deselection
  const handleAccountSelection = (index: number) => {
    if (selectedAccounts.includes(index)) {
      // If already selected, remove from selected accounts
      setSelectedAccounts((prev) => prev.filter((i) => i !== index));
    } else {
      // If not selected, open the action sheet
      setCurrentSelectedIndex(index);
      BottomSheetModalRef.current?.present();
    }
  };

  // Function to handle skill update confirmation
  const handleSkillUpdateConfirmation = () => {
    if (currentSelectedIndex !== null) {
      // Add the current index to selected accounts if not already present
      if (!selectedAccounts.includes(currentSelectedIndex)) {
        setSelectedAccounts((prev) => [...prev, currentSelectedIndex]);
      }

      // Close the bottom sheet
      BottomSheetModalRef.current?.dismiss();
    }
  };

  return (
    <View style={{ marginTop: 100 }}>
      <HomeSection
        title="Review Students"
        subtitle="Review All your students performance"
      >
        <View className="rounded-2xl bg-white p-4">
          <FlatList
            data={accountData}
            renderItem={({ item, index }) => (
              <View className="flex-row items-center justify-between">
                <Link
                  href={{
                    pathname: "/user/[id]",
                    params: { id: item.id || 1 },
                  }}
                >
                  <AccountCard
                    profileImage={item.profileImage}
                    name={item.name}
                    level={item.level}
                  />
                </Link>
                <Pressable onPress={() => handleAccountSelection(index)}>
                  <View className="flex-row items-center">
                    {selectedAccounts.includes(index) && (
                      <Text className="mr-1 text-sm font-roboto-500 font-medium text-black">
                        Updated
                      </Text>
                    )}
                    <Checkbox
                      status={
                        selectedAccounts.includes(index)
                          ? "checked"
                          : "unchecked"
                      }
                      onPress={() => handleAccountSelection(index)}
                    />
                  </View>
                </Pressable>
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
            ItemSeparatorComponent={() => <Divider size={12} />}
            scrollEnabled={false}
          />
        </View>
      </HomeSection>
      <ExpectedPayout />
      <SkillUpdateModal
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        onConfirm={handleSkillUpdateConfirmation}
      />
    </View>
  );
};

export default StudentsReview;
