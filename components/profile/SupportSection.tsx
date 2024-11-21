import { router } from "expo-router";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import SectionContainer from "@/components/profile/SectionContainer";
import { FAQIcon, SupportIcon } from "@/constants/icons";

interface Props {}

export default function SupportSection({}: Props) {
  const handleGoToFAQ = () => {
    router.push("/support/faqs");
  };

  const handleGoToContactUs = () => {
    router.push("/support/contact-us");
  };

  return (
    <SectionContainer title="Support">
      <ArrowPressable text="FAQ's" Icon={<FAQIcon />} onPress={handleGoToFAQ} />
      <Divider className="mx-4" />
      <ArrowPressable
        text="contact us"
        Icon={<SupportIcon />}
        onPress={handleGoToContactUs}
      />
    </SectionContainer>
  );
}
