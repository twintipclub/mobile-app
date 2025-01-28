import React, { RefObject } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import SheetHeader from "@/components/home/sections/(teacher)/ExpectedPayoutSheet/SheetHeader";

// Define types for bank details and class summary
interface BankDetails {
  bankName: string;
  iban: string;
  accountNumber: string;
  additionalInfo: string;
}

interface ClassSummaryItem {
  type: string;
  count: number;
  amount: number;
}

interface ExpectedPayoutSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  bankDetails: BankDetails;
  classSummary: ClassSummaryItem[];
}

const BankDetailsSection: React.FC<{ details: BankDetails }> = ({
  details,
}) => (
  <View className="gap-4 rounded-xl bg-[#f5f5f5] p-4">
    {[
      { label: "Bank name", value: details.bankName },
      { label: "IBAN", value: details.iban },
      { label: details.accountNumber, value: details.additionalInfo },
    ].map(({ label, value }, index) => (
      <View key={index} className="gap-1">
        <Text className="text-base font-bold font-roboto-700">{label}</Text>
        <Text className="text-base font-roboto-400">{value}</Text>
      </View>
    ))}
  </View>
);

const ClassSummarySection: React.FC<{ summary: ClassSummaryItem[] }> = ({
  summary,
}) => {
  const totalAmount = summary.reduce((total, item) => total + item.amount, 0);

  return (
    <View className="gap-4 mb-6">
      <Text className="text-xl font-bold font-roboto-700 tracking-wide">
        Classes summary
      </Text>
      <View className="gap-6">
        {summary.map((item, index) => (
          <View key={index} className="flex-row justify-between">
            <View className="flex-row gap-4">
              <Text className="text-base font-medium font-roboto-500 tracking-wide">
                {item.count}x
              </Text>
              <Text className="text-base font-bold font-roboto-700 tracking-wide">
                {item.type}
              </Text>
            </View>
            <Text className="text-base font-medium font-roboto-500 tracking-wide">
              ${item.amount}
            </Text>
          </View>
        ))}
        <Divider />
      </View>

      <View className="flex-row justify-between">
        <Text className="text-base font-medium font-roboto-500 tracking-wide">
          Total
        </Text>
        <Text className="text-lg font-bold font-roboto-700 tracking-wide">
          ${totalAmount}
        </Text>
      </View>
    </View>
  );
};

export const ExpectedPayoutSheet: React.FC<ExpectedPayoutSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  bankDetails,
  classSummary,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["68%"]}
    >
      <SheetHeader onClose={handleClose} />

      <Text className="font-bold font-roboto-700 text-xl tracking-wide my-4">
        Bank Details
      </Text>

      <BankDetailsSection details={bankDetails} />

      <Divider size={32} />

      <ClassSummarySection summary={classSummary} />
    </ActionSheet>
  );
};
