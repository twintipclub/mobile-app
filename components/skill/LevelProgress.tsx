import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";
import { Level } from "@/lib/mappers/user/mapLevelsSkillsResponseToLevelsSkills";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Text as SvgText } from "react-native-svg";

interface CircularProgressProps {
  size?: number;
  strokeWidth?: number;
  progressColor?: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  currentLevel: Level;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 250,
  strokeWidth = 20,
  progressColor = "#0471AF",
  backgroundColor = "#e0e0e0",
  textColor = "#34303d",
  className = "",
  currentLevel,
}) => {
  // Animation shared value for strokeDashoffset
  const animatedProgress = useSharedValue(0);

  // Trigger animation when level changes
  React.useEffect(() => {
    // Animate progress from 0 to the actual progress
    animatedProgress.value = withTiming(currentLevel.levelProgress / 100, {
      duration: 500,
    });
  }, [animatedProgress, currentLevel.levelProgress]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  // Animated style for strokeDashoffset
  const animatedCircleStyle = useAnimatedStyle(() => {
    const strokeDashoffset =
      circumference - animatedProgress.value * circumference;

    return {
      strokeDashoffset,
    };
  });

  const center = size / 2;
  const AnimatedCircle = Animated.createAnimatedComponent(Circle);

  return (
    <View className={cn("items-center justify-center", className)}>
      <Svg width={size} height={size}>
        {/* Background Circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated Progress Circle */}
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={progressColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          style={animatedCircleStyle}
        />
        <SvgText
          x={center}
          y={center}
          textAnchor="middle"
          fontSize="64"
          fontWeight="bold"
          fill={textColor}
        >
          {currentLevel.rank}
        </SvgText>
        <SvgText
          x={center}
          y={center + 30}
          textAnchor="middle"
          fontSize="18"
          fill={textColor}
        >
          {currentLevel.name}
        </SvgText>
      </Svg>
      <Text className={`mt-4 text-lg font-roboto-400 tracking-tight`}>
        You're{" "}
        <Text className="font-bold font-roboto-700">
          {currentLevel.pointsToNextLevel}
        </Text>
        Pts away from level {currentLevel.rank + 1}
      </Text>
    </View>
  );
};

export default CircularProgress;
