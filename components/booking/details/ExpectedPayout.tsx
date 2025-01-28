import { useRef } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ArrowPressable from "@/components/common/ArrowPressable";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import { AccountBalanceWalletIcon } from "@/constants/icons";

interface Props {
  disabled: boolean;
}

export default function ExpectedPayout({ disabled }: Props) {
  const payoutRef = useRef<BottomSheetModalMethods>(null);

  const handlePayoutSheetOpen = () => {
    payoutRef.current?.present();
  };

  const handlePayoutSheetClose = () => {
    payoutRef.current?.dismiss();
  };

  return (
    <>
      <View className="gap-4">
        <SectionTitle
          title="View expected payout"
          description="You need to fill all the students record to check your payout"
        />

        <ArrowPressable
          text="View Daily Expected Payout"
          Icon={<AccountBalanceWalletIcon />}
          disabled={disabled}
          onPress={handlePayoutSheetOpen}
        />
      </View>

      <ActionSheet
        BottomSheetModalRef={payoutRef}
        handleSheetChanges={() => {}}
        snapPoints={["75%", "100%"]}
      >
        <ActionSheetTitle
          title="Expected Payout"
          handleSheetClose={handlePayoutSheetClose}
        />

        <Text className="font-bold font-roboto-700 text-xl tracking-wide my-4">
          Bank Details
        </Text>

        <View className="gap-4 rounded-xl bg-[#f5f5f5] p-4">
          <View className="gap-1">
            <Text className="text-base font-bold font-roboto-700">
              Bank name
            </Text>
            <Text className="text-base font-roboto-400">Audi</Text>
          </View>
          <View className="gap-1">
            <Text className="text-base font-bold font-roboto-700">IBAN</Text>
            <Text className="text-base font-roboto-400">
              21231231 231232132 123123123
            </Text>
          </View>
          <View className="gap-1">
            <Text className="text-base font-bold font-roboto-700">
              31123 421123123
            </Text>
            <Text className="text-base font-roboto-400">Audi</Text>
          </View>
        </View>

        <Divider size={32} />

        <View className="gap-4 mb-6">
          <Text className="text-xl font-bold font-roboto-700 tracking-wide">
            Classes summary
          </Text>
          <View className="gap-6">
            <View className="flex-row justify-between">
              <View className="flex-row gap-4">
                <Text className="text-base font-medium font-roboto-500 tracking-wide">
                  5x
                </Text>
                <Text className="text-base font-bold font-roboto-700 tracking-wide">
                  Full Day Students
                </Text>
              </View>
              <Text className="text-base font-medium font-roboto-500 tracking-wide">
                $200
              </Text>
            </View>
            <View className="flex-row justify-between">
              <View className="flex-row gap-4">
                <Text className="text-base font-medium font-roboto-500 tracking-wide">
                  5x
                </Text>
                <Text className="text-base font-bold font-roboto-700 tracking-wide">
                  Half Day Students
                </Text>
              </View>
              <Text className="text-base font-medium font-roboto-500 tracking-wide">
                $100
              </Text>
            </View>
          </View>

          <Divider />
        </View>

        <View className="flex-row justify-between">
          <Text className="text-base font-medium font-roboto-500 tracking-wide">
            Total
          </Text>
          <Text className="text-lg font-bold font-roboto-700 tracking-wide">
            $300
          </Text>
        </View>
      </ActionSheet>
    </>
  );
}
