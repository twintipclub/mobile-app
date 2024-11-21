import { FlatList, Text, View } from "react-native";
import Divider from "@/components/common/Divider";
import Chip from "@/components/ui/Chip";
import { STATUSES } from "./statuses";

interface PayoutData {
  type: "Private session" | "Group session";
  date: string;
  status: keyof typeof STATUSES;
}

interface Props {}

const renderPaymentItem = ({ item }: { item: PayoutData }) => (
  <>
    <View className="justify-between flex-row">
      <View className="flex-1">
        <Text className="text-base font-roboto-700 font-bold leading-normal">
          {item.type}
        </Text>
        <Text className="text-[#999] text-sm font-medium font-roboto-500 leading-normal">
          {item.date}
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

export default function PayoutList({}: Props) {
  return (
    <FlatList
      data={PAYOUT_DATA}
      keyExtractor={(item, index) => index + item.type + item.date}
      renderItem={renderPaymentItem}
      contentContainerClassName="bg-white rounded-xl p-4 "
      ItemSeparatorComponent={() => <Divider size={16} />}
    />
  );
}

const PAYOUT_DATA: PayoutData[] = [
  {
    type: "Private session",
    date: "10 Dec 2024",
    status: "IN_PROGRESS",
  },
  {
    type: "Private session",
    date: "9 Dec 2024",
    status: "READY",
  },
  {
    type: "Group session",
    date: "8 Dec 2024",
    status: "SESSION_NOT_CLOSED",
  },
  {
    type: "Private session",
    date: "7 Dec 2024",
    status: "READY",
  },
  {
    type: "Private session",
    date: "6 Dec 2024",
    status: "READY",
  },
];
