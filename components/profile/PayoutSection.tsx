import { router } from "expo-router";
import SectionContainer from "@/components/profile/SectionContainer";
import ArrowPressable from "../common/ArrowPressable";
import { WalletIcon } from "@/constants/icons";

interface Props {}

export default function PayoutSection({}: Props) {
  const handleGoToPayout = () => {
    router.push("/profile/payout");
  };

  return (
    <SectionContainer title="Payout">
      <ArrowPressable
        text="View June Expected Payout"
        Icon={<WalletIcon />}
        onPress={handleGoToPayout}
      />
    </SectionContainer>
  );
}
