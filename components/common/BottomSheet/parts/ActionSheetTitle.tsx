import { Text, View } from "react-native";
import { IconButton } from "react-native-paper";
import { cn } from "@/lib/cn";
import { CloseIcon } from "@/constants/icons";

interface Props {
  title: string;
  handleSheetClose: () => void;
  className?: string;
}

export default function ActionSheetTitle({
  title,
  handleSheetClose,
  className,
}: Props) {
  return (
    <View
      className={cn(
        "relative flex w-full items-center justify-center border-b border-[#C4C4C4] py-[18px]",
        className,
      )}
    >
      <Text className="font-bold font-roboto-700">{title}</Text>
      <IconButton
        icon={() => <CloseIcon />}
        onPress={handleSheetClose}
        size={20}
        style={{
          position: "absolute",
          right: 21,
          top: "25%",
        }}
      />
    </View>
  );
}
