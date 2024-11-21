import { router } from "expo-router";
import SectionContainer from "@/components/profile/SectionContainer";
import ArrowPressable from "../common/ArrowPressable";
import { PrivacyIcon } from "@/constants/icons";

interface Props {}

export default function LegalSection({}: Props) {
  const handleGoToPrivacyPolicy = () => {
    router.push("/privacy-policy");
  };

  return (
    <SectionContainer title="Legal">
      <ArrowPressable
        text="Privacy Policy"
        Icon={<PrivacyIcon />}
        onPress={handleGoToPrivacyPolicy}
      />
    </SectionContainer>
  );
}
