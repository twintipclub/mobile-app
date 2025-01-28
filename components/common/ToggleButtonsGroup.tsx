import { View } from "react-native";
import { cn } from "@/lib/cn";
import ToggleButton, { ToggleButtonClassNames } from "./ToggleButton";

interface Props extends ToggleButtonClassNames {
  value: string | string[];
  onValueChange: (value: string) => void;
  items: { label: string; value: string }[];
  containerClassName?: string;
}

export default function ToggleButtonsGroup({
  value,
  onValueChange,
  items,
  containerClassName,
  ...props
}: Props) {
  return (
    <View
      className={cn(
        "flex-row items-center gap-2 rounded-full bg-gray-200 p-1",
        containerClassName,
      )}
    >
      {items.map((item, index) => (
        <ToggleButton
          key={`${item.value}-${index}`}
          label={item.label}
          isSelected={
            typeof value === "string"
              ? item.value === value
              : value?.includes?.(item.value)
          }
          onPress={() => onValueChange(item.value)}
          {...props}
        />
      ))}
    </View>
  );
}
