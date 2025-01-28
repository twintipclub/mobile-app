import { useEffect } from "react";
import { Pressable, Text } from "react-native";
import { cn } from "@/lib/cn";
import { useFormikContext } from "formik";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { CheckMarkIcon } from "@/constants/icons";

export type SelectionButtonItemType = {
  label: string;
  value: string;
};

export interface SelectionButtonClassNames {
  className?: string;
  activeClassName?: string;
  iconClassName?: string;
  textClassName?: string;
}

interface SelectionButtonProps<FormValues> extends SelectionButtonClassNames {
  item: SelectionButtonItemType;
  name: NestedKeyOf<FormValues>;
}

export default function SelectionButton<FormValues>({
  item,
  name,
  className,
  activeClassName,
  iconClassName,
  textClassName,
}: SelectionButtonProps<FormValues>) {
  const { setFieldValue, values } = useFormikContext<FormValues>();
  const fieldValue = values[name as keyof FormValues];
  const isSelected = fieldValue === item.value;
  const scale = useSharedValue(isSelected ? 1 : 0);

  useEffect(() => {
    scale.value = isSelected
      ? withTiming(1, { duration: 300 })
      : withTiming(0, { duration: 300 });
  }, [isSelected, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: scale.value,
      width: scale.value * 24,
      marginRight: scale.value * 8,
    };
  });

  return (
    <Pressable
      className={cn(
        "flex-row items-center justify-center py-2 px-4 bg-[#f5f5f5] rounded-lg transition-colors",
        isSelected ? cn("bg-primary-500", activeClassName) : "",
        className,
      )}
      onPress={() => setFieldValue(name, item.value)}
    >
      <Animated.View style={animatedStyle} className={iconClassName}>
        <CheckMarkIcon />
      </Animated.View>
      <Text
        className={cn(
          "text-xs font-medium font-roboto-500  transition-colors text-black",
          isSelected ? "text-white" : "",
          textClassName,
        )}
      >
        {item.label}
      </Text>
    </Pressable>
  );
}
