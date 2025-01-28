import React from "react";
import { Button } from "react-native-paper";

const TwinButton = ({
  children,
  onPress,
}: {
  children: React.ReactNode;
  onPress?: () => void;
}) => {
  return (
    <Button
      mode="contained"
      contentStyle={{ height: 56 }}
      theme={{
        roundness: 100,
        colors: {
          onSurfaceDisabled: "#fff",
          surfaceDisabled: "#C4C4C4",
        },
      }}
      onPress={onPress}
    >
      {children}
    </Button>
  );
};

export default TwinButton;
