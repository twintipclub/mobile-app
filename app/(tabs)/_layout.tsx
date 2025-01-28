import { Tabs, usePathname } from "expo-router";
import TabBar from "@/components/ui/TabBar";

export default function TabsLayout() {
  const pathname = usePathname();

  const isTabBarVisible = !(
    pathname.includes("profile/") || pathname.includes("booking/")
  );

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (isTabBarVisible ? <TabBar {...props} /> : null)}
    >
      <Tabs.Screen name="home/index" />
      <Tabs.Screen name="booking" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
