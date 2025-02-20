import React, { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/cn";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface Props {
  value: boolean;
  onValueChange: () => void;
  label?: string;
  className?: string;
  labelClassName?: string;
  disabled?: boolean;
}

const Switch: React.FC<Props> = ({
  value,
  onValueChange,
  label,
  className,
  labelClassName,
  disabled,
}) => {
  const position = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    position.value = withTiming(value ? 1 : 0, { duration: 200 });
  }, [position, value]);

  const toggleSwitch = () => {
    position.value = withTiming(value ? 0 : 1, { duration: 200 });
    onValueChange();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value * 16 + 2 }],
  }));

  return (
    <Pressable
      onPress={toggleSwitch}
      className={cn(
        "flex-row items-center gap-2 transition-opacity",
        disabled && "opacity-40",
        className,
      )}
      disabled={disabled}
    >
      {label && (
        <Text
          className={cn(
            "text-sm font-medium font-roboto-500 tracking-wide",
            labelClassName,
          )}
        >
          {label}
        </Text>
      )}
      <View
        className={`h-[26px] w-12 rounded-full justify-center ${value ? "bg-primary-500" : "bg-[#C4C4C4]"} transition-colors`}
      >
        <Animated.View
          style={animatedStyle}
          className="h-[22px] w-[22px] bg-white rounded-full"
        />
      </View>
    </Pressable>
  );
};

export default Switch;
