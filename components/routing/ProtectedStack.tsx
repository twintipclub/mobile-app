import { Redirect, Stack } from "expo-router";
import { CustomStackProps } from "./stack";
import { useUser } from "@/store/user-context";

export default function ProtectedStack({ screens, ...rest }: CustomStackProps) {
  const { user } = useUser();

  // Redirect to the index screen if the user is not authenticated
  if (!user?.token || !user?.id) {
    return <Redirect href="/" />;
  }

  // Render the protected stack if the user is logged in
  return (
    <Stack {...rest}>
      {screens.map((screen) => (
        <Stack.Screen key={screen.name} name={screen.name} />
      ))}
    </Stack>
  );
}
