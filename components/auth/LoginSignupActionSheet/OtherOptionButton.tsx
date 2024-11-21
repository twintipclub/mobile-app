import { View } from "react-native";
import { Button } from "react-native-paper";

interface Props {
  onPress?: () => void;
  Icon: () => JSX.Element;
  text: string;
}

export default function OtherOptionButton({ onPress, Icon, text }: Props) {
  return (
    <View className="relative">
      <Button
        mode="outlined"
        contentStyle={{ height: 56 }}
        theme={{ roundness: 100 }}
        onPress={onPress}
        textColor="#000"
      >
        {text}
      </Button>

      <View className="absolute left-9 top-1/2 -translate-y-1/2">
        <Icon />
      </View>
    </View>
  );
}
