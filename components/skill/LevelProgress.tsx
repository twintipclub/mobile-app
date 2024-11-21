import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import Svg, { Circle, Text as SvgText } from "react-native-svg";
import { useLevelProgress } from "@/store/level-progress-context";

interface CircularProgressProps {
  level?: number;
  title?: string;
  pointsToNext?: number;
  size?: number;
  strokeWidth?: number;
  progressColor?: string;
  backgroundColor?: string;
  progress?: number;
  textColor?: string;
  className?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 250,
  strokeWidth = 20,
  progressColor = "#0471AF",
  backgroundColor = "#e0e0e0",
  textColor = "#34303d",
  className = "",
}) => {
  const { currentLevelProgress } = useLevelProgress();
  const { currentLevel, title, pointsToNext, progress } = currentLevelProgress;

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - Math.min(1, Math.max(0, progress)) * circumference;
  const center = size / 2;

  return (
    <View className={cn("items-center justify-center", className)}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={progressColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
        <SvgText
          x={center}
          y={center}
          textAnchor="middle"
          fontSize="64"
          fontWeight="bold"
          fill={textColor}
        >
          {currentLevel}
        </SvgText>
        <SvgText
          x={center}
          y={center + 30}
          textAnchor="middle"
          fontSize="18"
          fill={textColor}
        >
          {title}
        </SvgText>
      </Svg>
      <Text className={`mt-4 text-lg font-roboto-400 tracking-tight`}>
        You're <Text className="font-bold font-roboto-700">{pointsToNext}</Text>
        Pts away from level {currentLevel + 1}
      </Text>
    </View>
  );
};

export default CircularProgress;
