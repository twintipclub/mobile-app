import { ReactNode } from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";

interface Props {
  className?: string;
  children: ReactNode;
}

export default function ScreenContainer({ className, children }: Props) {
  return (
    <View
      className={cn("h-full flex-1 px-4 pb-[34px] pt-[55px]", className)}
      style={{ flex: 1 }}
    >
      {children}
    </View>
  );
}
