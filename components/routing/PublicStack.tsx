import { Stack } from "expo-router";
import { CustomStackProps } from "./stack";

export default function PublicStack({ screens, ...rest }: CustomStackProps) {
  return (
    <Stack {...rest}>
      {screens.map((screen) => (
        <Stack.Screen key={screen.name} name={screen.name} />
      ))}
    </Stack>
  );
}
