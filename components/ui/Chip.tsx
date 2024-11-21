import { ReactNode } from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  className?: string;
  textClassName?: string;
}

export default function Chip({ children, className, textClassName }: Props) {
  return (
    <View
      className={cn(
        "py-2 px-3 rounded-full bg-primary-300 items-center justify-center",
        className,
      )}
    >
      <Text
        className={cn(
          "text-sm font-medium font-roboto-500 tracking-wide leading-[16.4px] text-center",
          textClassName,
        )}
      >
        {children}
      </Text>
    </View>
  );
}
