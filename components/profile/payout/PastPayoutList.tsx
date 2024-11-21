import { useRef } from "react";
import { FlatList, Text, View } from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Divider from "@/components/common/Divider";
import Chip from "@/components/ui/Chip";
import { STATUSES } from "./statuses";

interface PayoutData {
  data: string;
  amount: string;
  status: keyof typeof STATUSES;
}

interface Props {}

const renderPaymentItem = ({ item }: { item: PayoutData }) => (
  <>
    <View className="justify-between flex-row">
      <View className="flex-1">
        <Text className="text-base font-roboto-700 font-bold leading-normal">
          {item.data}
        </Text>
        <Text className="text-[#999] text-sm font-medium font-roboto-500 leading-normal">
          {item.amount}
        </Text>
      </View>
      <View>
        <Chip className={STATUSES[item.status].color}>
          {STATUSES[item.status].name}
        </Chip>
      </View>
    </View>
  </>
);

interface Props {}

export default function PastPayoutList({}: Props) {
  const pastPayoutsSheetRef = useRef<BottomSheetModalMethods>(null);

  return (
    <BottomSheet
      ref={pastPayoutsSheetRef}
      onChange={() => {}}
      snapPoints={["10%", "50%", "70%", "100%"]}
      backdropComponent={BottomSheetBackdrop}
    >
      <BottomSheetView className="flex-1 px-4 py-2 rounded-t-3xl gap-8">
        <Text className="text-lg font-bold font-roboto-700 leading-normal">
          Past Payouts
        </Text>
        <FlatList
          data={PAYOUT_DATA}
          keyExtractor={(item, index) => index + item.data + item.amount}
          renderItem={renderPaymentItem}
          contentContainerClassName="bg-white rounded-xl"
          ItemSeparatorComponent={() => <Divider size={16} />}
        />
      </BottomSheetView>
    </BottomSheet>
  );
}

const PAYOUT_DATA: PayoutData[] = [
  {
    data: "November 2024",
    amount: "$1000",
    status: "PAID",
  },
  {
    data: "November 2024",
    amount: "$1000",
    status: "PAID",
  },
  {
    data: "November 2024",
    amount: "$1000",
    status: "PAID",
  },
];
