import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import ScreenContainer from "@/components/common/ScreenContainer";
import PastPayoutList from "@/components/profile/payout/PastPayoutList";
import PayoutList from "@/components/profile/payout/PayoutList";
import { STATUSES } from "@/components/profile/payout/statuses";
import Chip from "@/components/ui/Chip";
import { ArrowBackIcon } from "@/constants/icons";

interface Props {}

export default function payout({}: Props) {
  const handleGoProfile = () => {
    router.push("/profile");
  };

  return (
    <ScreenContainer className="gap-8">
      <View className="gap-4">
        <View className="flex-row justify-between">
          <Pressable className="h-6 w-6 pl-1.5" onPress={handleGoProfile}>
            <ArrowBackIcon />
          </Pressable>

          <Chip className={STATUSES.IN_PROGRESS.color}>
            {STATUSES.IN_PROGRESS.name}
          </Chip>
        </View>

        <Text className="text-[#7B7881] font-bold font-roboto-700 text-lg leading-7 tracking-wide">
          Total Expected Payout - Dec 2024
        </Text>

        <Text className="text-[32px] leading-normal font-bold font-roboto-700">
          $1200
        </Text>
      </View>

      <PayoutList />

      <PastPayoutList />
    </ScreenContainer>
  );
}
