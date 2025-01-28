import { ReactNode } from "react";
import { StyleProp, Text, View, ViewStyle } from "react-native";
import {
  Button as PaperButton,
  ButtonProps as PaperButtonProps,
} from "react-native-paper";
import { cn } from "@/lib/cn";

interface ButtonProps extends Partial<PaperButtonProps> {
  onPress?: () => void;
  disabled?: boolean;
  containerClassName?: string;
  disabledClassName?: string;
  Icon?: ReactNode;
  iconPosition?: "left" | "right";
  iconClassName?: string;
  containerStyle?: StyleProp<ViewStyle>;
  textClassName?: string;
  roundness?: number;
}

export default function Button({
  disabled,
  onPress,
  containerClassName,
  containerStyle,
  disabledClassName = "bg-[#C4C4C4]",
  Icon,
  iconPosition = "left",
  iconClassName,
  textClassName,
  contentStyle = {},
  buttonColor = "transparent",
  theme = {},
  roundness = 100,
  children,
  ...props
}: ButtonProps) {
  return (
    <View
      className={cn(
        "relative rounded-full bg-black transition-colors overflow-hidden",
        containerClassName,
        !disabled ? "" : disabledClassName,
      )}
    >
      <PaperButton
        {...props}
        contentStyle={[{ height: 56, width: "100%" }, contentStyle]}
        style={
          props.mode === "outlined"
            ? { borderColor: "#000", borderWidth: 1 }
            : {}
        }
        theme={{
          roundness,
          ...theme,
        }}
        onPress={!disabled ? onPress : undefined}
        buttonColor={buttonColor}
      >
        <Text className={cn("font-medium font-roboto-500", textClassName)}>
          {children}
        </Text>
      </PaperButton>
      {Icon ? (
        <View
          className={cn(
            "absolute top-1/2 -translate-y-1/2",
            iconPosition === "right" ? "right-10" : "left-9",
            iconClassName,
          )}
        >
          {Icon}
        </View>
      ) : null}
    </View>
  );
}
