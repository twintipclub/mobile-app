import { Tabs } from "expo-router";
import TabBar from "@/components/ui/TabBar";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="home/index" />
      <Tabs.Screen name="booking" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
