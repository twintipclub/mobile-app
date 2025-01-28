import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { ArrowRightBlackIcon } from "@/constants/icons";

interface Props {
  onPress: () => void;
  disabled?: boolean;
  Icon?: ReactNode;
  title?: string;
  text: string;
  className?: string;
  textClassName?: string;
  RightComponent?: ReactNode;
}

export default function ArrowPressable({
  onPress,
  disabled,
  Icon,
  title,
  text,
  className,
  textClassName,
  RightComponent,
}: Props) {
  return (
    <Pressable
      className={cn(
        "flex-row items-center justify-between bg-white p-4 rounded-xl",

        className,
      )}
      onPress={onPress}
      disabled={disabled}
    >
      <View
        className={`flex-row items-center gap-2 ${disabled ? "opacity-40" : ""}`}
      >
        {Icon}
        <View className="gap-1 justify-center">
          {!!title && (
            <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
              {title}
            </Text>
          )}
          <Text
            className={cn(
              "text-sm font-roboto-500 font-medium leading-4 tracking-wide",
              textClassName,
            )}
          >
            {text}
          </Text>
        </View>
      </View>
      <View
        className={`justify-center ${RightComponent ? "" : "pr-2"} ${disabled ? "opacity-40" : ""}`}
      >
        {RightComponent ? RightComponent : <ArrowRightBlackIcon />}
      </View>
    </Pressable>
  );
}
