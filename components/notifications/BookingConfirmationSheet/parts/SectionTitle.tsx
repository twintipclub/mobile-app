import React from "react";
import { Text } from "react-native";

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Text className="mb-4 text-xl font-roboto-700 font-bold tracking-tight text-black">
    {children}
  </Text>
);

export default SectionTitle;
