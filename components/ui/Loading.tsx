import { Dimensions, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { cn } from "@/lib/cn";
import { colors } from "@/constants/constants";

const screenWidth = Dimensions.get("window").width;

interface LoadingProps {
  size?: number | "small" | "large";
  color?: string;
  className?: string;
}

export default function Loading({
  className,
  size = screenWidth * 0.2,
  color = colors.primary[500],
}: LoadingProps) {
  return (
    <View className={cn("flex-1 justify-center items-center", className)}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}
