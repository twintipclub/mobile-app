import { Redirect, Stack } from "expo-router";
import { CustomStackProps } from "./stack";
import { useUser } from "@/store/user-context";

export default function UnauthenticatedStack({
  screens,
  ...rest
}: CustomStackProps) {
  const { user } = useUser();
  // Redirect to the home screen if the user is authenticated
  if (user?.token || user?.id) {
    return <Redirect href="/home" />;
  }

  // Render the UnauthenticatedS stack if the user is logged out
  return (
    <Stack {...rest}>
      {screens.map((screen) => (
        <Stack.Screen key={screen.name} name={screen.name} />
      ))}
    </Stack>
  );
}
