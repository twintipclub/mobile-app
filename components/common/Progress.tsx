// Progress.tsx
import React from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";

type ProgressSize = "xs" | "sm" | "md" | "lg";

interface ProgressProps {
  value?: number;
  max?: number;
  className?: string;
  size?: ProgressSize;
  children: React.ReactNode;
}

interface ProgressFilledTrackProps {
  value: number;
  className?: string;
}

const Progress: React.FC<ProgressProps> & {
  FilledTrack: React.FC<ProgressFilledTrackProps>;
} = ({ value = 0, max = 100, className = "", size = "md", children }) => {
  const sizeClasses: Record<ProgressSize, string> = {
    xs: "h-1",
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  };

  const heightClass = sizeClasses[size];

  return (
    <View
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: max,
        now: value,
      }}
      className={cn(
        "relative overflow-hidden rounded-full",
        heightClass,
        className,
      )}
    >
      {children}
    </View>
  );
};

const ProgressFilledTrack: React.FC<ProgressFilledTrackProps> = ({
  value = 0,
  className = "",
}) => {
  // Calculate the width percentage based on value
  const width = Math.min(Math.max(value, 0), 100);

  return (
    <View
      className={cn("absolute bottom-0 left-0 top-0", className)}
      style={{
        width: `${width}%`,
      }}
    />
  );
};

Progress.FilledTrack = ProgressFilledTrack;

export default Progress;
