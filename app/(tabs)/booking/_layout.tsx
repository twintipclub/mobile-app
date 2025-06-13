import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="student-list" />
      <Stack.Screen name="availability/add" />
      <Stack.Screen name="season-pass" />
      <Stack.Screen name="preferred-trainers" />
      <Stack.Screen name="select-trainers" />
      <Stack.Screen name="[id]" />
      <Stack.Screen name="add-guest" />
      <Stack.Screen name="booking-summary" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="successful" />
    </Stack>
  );
}
