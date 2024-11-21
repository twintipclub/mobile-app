import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { FontAwesome } from "@expo/vector-icons";

interface Props {
  onPress: () => void;
  Icon?: ReactNode;
  title?: string;
  text: string;
  className?: string;
  RightComponent?: ReactNode;
}

export default function ArrowPressable({
  onPress,
  Icon,
  title,
  text,
  className,
  RightComponent,
}: Props) {
  return (
    <Pressable
      className={cn(
        "flex-row items-center justify-between bg-white p-4 rounded-xl",
        className,
      )}
      onPress={onPress}
    >
      <View className="flex-row items-center gap-2">
        {Icon}
        <View className="gap-1 justify-center">
          {!!title && (
            <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
              {title}
            </Text>
          )}
          <Text className="text-sm font-roboto-500 font-medium leading-4 tracking-wide">
            {text}
          </Text>
        </View>
      </View>
      <View className="h-6 w-6 justify-center">
        {RightComponent ? (
          RightComponent
        ) : (
          <FontAwesome name={"chevron-right"} />
        )}
      </View>
    </Pressable>
  );
}
