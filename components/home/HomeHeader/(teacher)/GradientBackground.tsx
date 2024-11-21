import React, { ReactNode } from "react";
import { ImageBackground, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { homeBanner } from "@/constants/assets";

const GradientBackground = ({ children }: { children: ReactNode }) => {
  return (
    <ImageBackground source={{ uri: homeBanner }}>
      <LinearGradient
        colors={["transparent", "#1c1a21"]}
        start={[0, 0]}
        end={[0, 1.7]}
        style={styles.imageBackground}
        className="rounded-xl"
      >
        {children}
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "flex-end",
    minHeight: 535,
  },
});

export default GradientBackground;
