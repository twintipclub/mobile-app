import { View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import SectionTitle from "@/components/common/SectionTitle";
import { PhonePrimaryIcon } from "@/constants/icons";

export default function Support() {
  const handleGoToSupport = () => {
    // TODO: Navigate to support
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="I can't make it"
        description="For cancellations you need to contact us"
      />

      <ArrowPressable
        Icon={<PhonePrimaryIcon />}
        text="Contact us for support"
        onPress={handleGoToSupport}
      />
    </View>
  );
}
