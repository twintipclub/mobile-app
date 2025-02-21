import { Text, TouchableOpacity } from "react-native";
import { cn } from "@/lib/cn";

export interface ToggleButtonClassNames {
  className?: string;
  selectedClassName?: string;
  textClassName?: string;
  textSelectedClassName?: string;
}

interface ToggleButtonProps extends ToggleButtonClassNames {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({
  label,
  isSelected,
  onPress,
  className,
  selectedClassName = "bg-primary-300",
  textClassName,
  textSelectedClassName,
  disabled,
}) => (
  <TouchableOpacity
    onPress={onPress}
    className={cn(
      "rounded-full px-4 py-2 items-center justify-center transition-colors",
      isSelected ? cn("bg-[#a5d4ef]", selectedClassName) : "",
      className,
    )}
    disabled={disabled}
  >
    <Text
      className={cn(
        "text-center text-base font-roboto-500 font-medium text-gray-700",
        isSelected ? cn("text-black", textSelectedClassName) : "",
        textClassName,
      )}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

export default ToggleButton;
