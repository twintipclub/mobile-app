import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";
import SingleOTPDigitInput from "./SingleOTPDigitInput";

interface Props {
  validateOtp: (otp: string) => boolean;
  onSuccess: () => void;
  onFail: () => void;
  onSendNewOtp: () => void;
}

export default function OTPInputField({
  validateOtp,
  onSuccess,
  onFail,
  onSendNewOtp,
}: Props) {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [isValid, setIsValid] = useState(false);
  const [isInValid, setIsInValid] = useState(false);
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
    if (otp.every((digit) => digit !== "")) {
      // TODO: add real otp backend validation
      if (validateOtp(otp.join(""))) {
        setIsValid(true);
        setIsInValid(false);
        onSuccess();
      } else {
        setIsValid(false);
        setIsInValid(true);
        onFail();
      }
    } else {
      setIsValid(false);
      setIsInValid(false);
    }
  }, [onFail, onSuccess, otp, validateOtp]);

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
        <Button
          mode="text"
          textColor="#000"
          labelStyle={{
            fontWeight: 500,
            fontSize: 16,
            color: timeToResend === 0 && !isValid ? "#000" : "#C4C4C4",
          }}
          disabled={timeToResend > 0 || isValid}
          onPress={onSendNewOtp}
        >
          Send a new code
        </Button>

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
