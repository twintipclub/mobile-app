import React, { useEffect } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface Props {
  value: boolean;
  onValueChange: () => void;
  className?: string;
}

const Switch: React.FC<Props> = ({ value, onValueChange, className }) => {
  const position = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    position.value = withTiming(value ? 1 : 0, { duration: 200 });
  }, [value]);

  const toggleSwitch = () => {
    position.value = withTiming(value ? 0 : 1, { duration: 200 });
    onValueChange();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value * 16 + 2 }],
  }));

  return (
    <Pressable onPress={toggleSwitch} className={className}>
      <View
        className={`h-[26px] w-12 rounded-full justify-center ${value ? "bg-primary-500" : "bg-[#C4C4C4]"} transition-colors`}
      >
        <Animated.View
          style={animatedStyle}
          className="h-[22px] w-[22px] bg-white rounded-full"
        />
      </View>
    </Pressable>
  );
};

export default Switch;
