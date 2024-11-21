import { TextInput } from "react-native-paper";
import { getFeedBackColor } from "@/lib/getFeedBackColor";

interface Props {
  assignRef: (ref: TextInput) => void;
  digit: string;
  onChangeText: (text: string) => void;
  onKeyPress: (event: { nativeEvent: { key: string } }) => void;
  isValid: boolean;
  isInValid: boolean;
}

export default function SingleOTPDigitInput({
  digit,
  onChangeText,
  onKeyPress,
  isValid,
  isInValid,
  assignRef,
}: Props) {
  return (
    <TextInput
      mode="flat"
      ref={assignRef}
      value={digit}
      onChangeText={onChangeText}
      onKeyPress={onKeyPress}
      keyboardType="numeric"
      maxLength={1}
      underlineColor={getFeedBackColor(isValid, isInValid, "#C4C4C4")}
      underlineStyle={{
        borderRadius: 100,
        height: isValid ? 4 : 1,
      }}
      activeUnderlineColor={getFeedBackColor(isValid, isInValid)}
      cursorColor={getFeedBackColor(isValid, isInValid)}
      contentStyle={{
        textAlign: "center",
        fontSize: 32,
        fontWeight: "medium",
        paddingBottom: 16,
      }}
      style={{ backgroundColor: "transparent", flex: 1 }}
      readOnly={isValid}
    />
  );
}
