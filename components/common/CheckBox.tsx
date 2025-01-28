import { Text, View } from "react-native";
import { Checkbox } from "react-native-paper";

interface Props {
  checked: boolean;
  onPress: () => void;
  checkedText?: string;
}

export default function CheckBox({
  checked,
  onPress,
  checkedText = "Checked in",
}: Props) {
  return (
    <View className="flex-row items-center">
      <Text
        className={`mr-1 text-sm font-roboto-500 font-medium text-black ${checked ? "opacity-100" : "opacity-0"} transition-opacity`}
      >
        {checkedText}
      </Text>
      <Checkbox status={checked ? "checked" : "unchecked"} onPress={onPress} />
    </View>
  );
}
