import React from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";

interface Props {
  size?: number;
  className?: string;
}

const Divider = ({ size, className }: Props) => {
  return (
    <View
      className={cn("h-px bg-[#d9d9d9]", className)}
      style={{ marginVertical: size }}
    />
  );
};

export default Divider;
