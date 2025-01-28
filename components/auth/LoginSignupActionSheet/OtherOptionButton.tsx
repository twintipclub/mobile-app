import { View } from "react-native";
import Button from "@/components/ui/Button";

interface Props {
  onPress?: () => void;
  Icon: () => JSX.Element;
  text: string;
}

export default function OtherOptionButton({ onPress, Icon, text }: Props) {
  return (
    <Button
      mode="outlined"
      onPress={onPress}
      textColor="#000"
      Icon={<Icon />}
      iconPosition="left"
      containerClassName="bg-transparent"
    >
      {text}
    </Button>
  );
}
