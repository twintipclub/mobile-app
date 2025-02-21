import { Stack } from "expo-router";

interface Props {}

export default function _layout({}: Props) {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="payout" />
      <Stack.Screen name="settings/notifications" />
      <Stack.Screen name="settings/login-and-security" />
      <Stack.Screen name="my-bookings" />
    </Stack>
  );
}
