import { Text } from "react-native";
import { View } from "react-native";
import { cn } from "@/lib/cn";

interface Props {
  className?: string;
}

export default function OrDivider({ className = "" }: Props) {
  return (
    <View className={cn("flex flex-row items-center gap-3", className)}>
      <View className="h-px grow bg-[#C5C5C5]" />
      <Text className="font-medium font-roboto-500 text-[#C5C5C5]">or</Text>
      <View className="h-px grow bg-[#C5C5C5]" />
    </View>
  );
}
