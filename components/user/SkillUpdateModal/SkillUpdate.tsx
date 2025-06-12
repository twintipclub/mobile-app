import React, { useState } from "react";
import { LayoutChangeEvent, PanResponder, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

const SkillUpdate = ({
  title,
  initialValue,
  onChangePercentage,
}: {
  title: string;
  initialValue: number;
  onChangePercentage?: (value: number) => void; // Accepts the new percentage value
}) => {
  const [panValue, setPanValue] = useState(0); // State for the slider position
  const [sliderWidth, setSliderWidth] = useState(0); // State for slider width
  const [sliderLeft, setSliderLeft] = useState(0); // State for slider left offset

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (e, gestureState) => {
      // Calculate the position within the slider bounds
      let newX = gestureState.moveX - sliderLeft;
      newX = Math.max(0, Math.min(newX, sliderWidth)); // Clamp the value between 0 and sliderWidth
      setPanValue(newX); // Update state value
      const newPercentage = Math.round((newX / sliderWidth) * 100);
      console.log(newPercentage);
      if (onChangePercentage) {
        onChangePercentage(newPercentage);
      }
    },
  });

  const handleSliderLayout = (event: LayoutChangeEvent) => {
    const { width, x } = event.nativeEvent.layout;
    setSliderWidth(width); // Update state value for slider width
    setSliderLeft(x); // Update state value for slider left offset
    setPanValue((initialValue / 100) * width); // Initialize thumb position
  };

  // Interpolation for the percentage display
  const displayPercentage = interpolate(panValue, [0, sliderWidth], [0, 100]);

  // Animated style for the slider fill
  const fillStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(panValue), // Animated width based on pan position
    };
  });

  // Animated style for the thumb position
  const thumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: withSpring(panValue) }], // Animated thumb position
    };
  });

  return (
    <View className="mb-4">
      <Text className="font-semibold mb-2 text-lg">{title}</Text>
      <View
        className="relative bg-[#C4C4C444] rounded-xl h-6 overflow-visible mx-4"
        onLayout={handleSliderLayout}
      >
        {/* Slider fill */}
        <Animated.View
          style={[
            fillStyle,
            {
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              backgroundColor: "#0077b6",
              borderBottomLeftRadius: 8,
              borderTopLeftRadius: 8,
            },
          ]}
        />
        {/* Movable thumb */}
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            thumbStyle,
            {
              position: "absolute",
              top: -6,
              left: 2,
              paddingEnd: 14,
            },
          ]}
        >
          <View
            style={{
              width: 3,
              height: 32,
              backgroundColor: "#0077b6",
              borderRadius: 8,
              borderColor: "transparent",
            }}
          />
        </Animated.View>
        {/* Percentage display */}
        <View className="absolute top-0 left-0 right-0 bottom-0 flex justify-center items-start pl-2">
          <Text className="text-white text-xs font-medium">
            {displayPercentage === 100
              ? "Completed"
              : `${displayPercentage.toFixed(2)}%`}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SkillUpdate;
