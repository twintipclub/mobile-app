import React from "react";
import { ImageBackground, ImageBackgroundProps, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface ClassCardProps {
  image: ImageBackgroundProps;
  title: string;
  subtitle: string;
}

const ClassCard: React.FC<ClassCardProps> = ({ image, title, subtitle }) => {
  return (
    <ImageBackground
      className="overflow-hidden rounded-xl"
      style={{ width: 260, minHeight: 360 }}
      source={image}
    >
      <LinearGradient
        colors={["transparent", "#1c1a21"]}
        start={[0, 0]}
        end={[0, 1.2]}
        style={{ flex: 1, padding: 16, justifyContent: "flex-end" }}
        className="rounded-xl"
      >
        <Text className="mb-1 text-2xl font-roboto-700 font-bold tracking-tight text-white">
          {title}
        </Text>
        <Text className="text-base font-roboto-400 font-normal leading-4 tracking-tight text-white">
          {subtitle}
        </Text>
      </LinearGradient>
    </ImageBackground>
  );
};

export default ClassCard;
