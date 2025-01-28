import React, { useCallback, useRef } from "react";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import HomeSection from "@/components/home/HomeSection";
import LinkItem from "@/components/home/LinkItem";
import { ExpectedPayoutSheet } from "@/components/home/sections/(teacher)/ExpectedPayoutSheet/ExpectedPayoutSheet";
import { WalletIcon } from "@/constants/icons";

const ExpectedPayout = () => {
  const ExpectedPayoutModalRef = useRef<BottomSheetModalMethods>(null);

  const handleExpectedPayoutSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);
  const openExpectedPayoutActionSheet = () => {
    ExpectedPayoutModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeExpectedPayoutActionSheet = () => {
    ExpectedPayoutModalRef.current?.close();
  };

  const bankDetails = {
    bankName: "Audi",
    iban: "21231231 231232132 123123123",
    accountNumber: "31123 421123123",
    additionalInfo: "Audi",
  };

  const classSummary = [
    { type: "Full Day Students", count: 5, amount: 200 },
    { type: "Half Day Students", count: 5, amount: 100 },
  ];

  return (
    <View>
      <HomeSection
        title={"View expected payout"}
        subtitle={
          "You need to fill all the students record to check your payout"
        }
      >
        <View className="rounded-xl bg-white p-4">
          <LinkItem
            title="View Daily Expected Payout"
            icon={<WalletIcon />}
            onPress={openExpectedPayoutActionSheet}
          />
        </View>

        <ExpectedPayoutSheet
          BottomSheetModalRef={ExpectedPayoutModalRef}
          handleSheetChanges={handleExpectedPayoutSheetChanges}
          handleClose={closeExpectedPayoutActionSheet}
          bankDetails={bankDetails}
          classSummary={classSummary}
        />
      </HomeSection>
    </View>
  );
};

export default ExpectedPayout;
