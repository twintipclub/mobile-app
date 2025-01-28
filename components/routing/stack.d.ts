import { ComponentProps } from "react";
import { Stack } from "expo-router";

// Define the type for the screen configuration
export type ScreenConfig = {
  name: string;
} & ComponentProps<typeof Stack.Screen>;

export type CustomStackProps = {
  screens: ScreenConfig[];
} & ComponentProps<typeof Stack>;
