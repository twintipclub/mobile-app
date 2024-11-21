import { View } from "react-native";
import { Button } from "react-native-paper";
import OTPInputField from "@/components/auth/otp/OTPInputField";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import { ArrowRightIcon } from "@/constants/icons";

interface Props {
  title: string;
  description: string;
  validateOtp: (otp: string) => boolean;
  onSuccess: () => void;
  onFail: () => void;
  onSendNewOtp: () => void;
  onProceed: () => void;
  showProceedButton: boolean;
}

export default function OTP({
  title,
  description,
  validateOtp,
  onSuccess,
  onFail,
  onSendNewOtp,
  onProceed,
  showProceedButton,
}: Props) {
  return (
    <ScreenContainer className="flex justify-between">
      <View>
        <TitleHeader title={title} description={description} />

        <View className="mt-6">
          <OTPInputField
            validateOtp={validateOtp}
            onSuccess={onSuccess}
            onFail={onFail}
            onSendNewOtp={onSendNewOtp}
          />
        </View>
      </View>

      <View className="relative">
        <Button
          mode="contained"
          contentStyle={{ height: 56 }}
          theme={{ roundness: 100 }}
          buttonColor={showProceedButton ? "#000" : "#C4C4C4"}
          labelStyle={{ color: "#fff" }}
          disabled={!showProceedButton}
          onPress={onProceed}
        >
          Proceed
        </Button>
        <View className="absolute right-10 top-1/2 -translate-y-1/2">
          <ArrowRightIcon />
        </View>
      </View>
    </ScreenContainer>
  );
}
