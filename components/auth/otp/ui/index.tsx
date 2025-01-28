import { useState } from "react";
import { View } from "react-native";
import OTPInputField from "@/components/auth/otp/ui/OTPInputField";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/constants/icons";

interface Props {
  title: string;
  description: string;
  validateOtp: (otp: string) => void;
  onIncompleteOtp: () => void;
  isValid: boolean;
  isInValid: boolean;
  onSendNewOtp: () => void;
  onProceed: () => void;
  showProceedButton: boolean;
}

export default function OTP({
  title,
  description,
  isValid,
  isInValid,
  validateOtp,
  onIncompleteOtp,
  onSendNewOtp,
  onProceed,
  showProceedButton,
}: Props) {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  return (
    <ScreenContainer className="flex justify-between">
      <View>
        <TitleHeader title={title} description={description} />

        <View className="mt-6">
          <OTPInputField
            otp={otp}
            setOtp={setOtp}
            isValid={isValid}
            isInValid={isInValid}
            onSendNewOtp={onSendNewOtp}
            validateOtp={validateOtp}
            onIncompleteOtp={onIncompleteOtp}
          />
        </View>
      </View>

      <Button
        disabled={!showProceedButton}
        onPress={onProceed}
        Icon={<ArrowRightIcon />}
        iconPosition="right"
        // className="w-full mt-6"
        labelStyle={{ color: "#fff" }}
      >
        Proceed
      </Button>
    </ScreenContainer>
  );
}
