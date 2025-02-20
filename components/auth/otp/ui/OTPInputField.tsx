import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { Button } from "react-native-paper";
import SingleOTPDigitInput from "./SingleOTPDigitInput";

interface Props {
  otp: string[];
  setOtp: (otp: string[]) => void;
  validateOtp: (otp: string) => void;
  onIncompleteOtp: () => void;
  isValid: boolean;
  isInValid: boolean;
  onSendNewOtp: () => void;
}

export default function OTPInputField({
  otp,
  setOtp,
  isValid,
  isInValid,
  onSendNewOtp,
  validateOtp,
  onIncompleteOtp,
}: Props) {
  const [timeToResend, setTimeToResend] = useState(30);
  // Define an array of refs with type annotation
  const inputs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timeToResend <= 0) return; // Exit early if no time left

    const timer = setTimeout(() => {
      setTimeToResend((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeToResend]);

  useEffect(() => {
    if (isValid) return;

    if (otp.every((digit) => digit !== "")) validateOtp(otp.join(""));
    else onIncompleteOtp();
  }, [isValid, onIncompleteOtp, otp, validateOtp]);

  const handleSendNewOtp = () => {
    setTimeToResend(30);
    onSendNewOtp();
  };

  const handleChange = (index: number) => (text: string) => {
    if (!(/^\d*$/.test(text) && text.length <= 1)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Move to next input automatically
    if (text && index < otp.length - 1) inputs.current[index + 1]?.focus();
  };

  const handleKeyPress =
    (index: number) => (e: { nativeEvent: { key: string } }) => {
      if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
        inputs.current[index - 1]?.focus();
      }
    };

  return (
    <View className="gap-4">
      <View className="flex flex-row gap-4">
        {otp.map((digit, index) => (
          <SingleOTPDigitInput
            key={`otp-${index}`}
            assignRef={(ref: TextInput) => (inputs.current[index] = ref)}
            digit={digit}
            onChangeText={handleChange(index)}
            onKeyPress={handleKeyPress(index)}
            isValid={isValid}
            isInValid={isInValid}
          />
        ))}
      </View>

      <View className="flex-row items-center justify-between">
        {!isValid ? (
          <Button
            mode="text"
            textColor="#000"
            labelStyle={{
              fontWeight: 500,
              fontSize: 16,
              color: timeToResend === 0 ? "#000" : "#C4C4C4",
            }}
            disabled={timeToResend > 0}
            onPress={handleSendNewOtp}
          >
            Send a new code
          </Button>
        ) : (
          <View />
        )}

        {timeToResend > 0 && !isInValid && !isValid && (
          <Text className="text-base font-roboto-500 font-medium text-[#C4C4C4]">
            Available in {timeToResend} seconds
          </Text>
        )}
        {isInValid && (
          <Text className="text-base font-roboto-500 font-medium text-error-500">
            Invalid Code
          </Text>
        )}
        {isValid && (
          <Text className="text-base font-roboto-500 font-medium text-success-500">
            Successful
          </Text>
        )}
      </View>
    </View>
  );
}
