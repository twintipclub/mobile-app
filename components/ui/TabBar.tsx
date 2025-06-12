import React from "react";
import { Href, router, usePathname } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useBooking } from "@/store/booking-context";
import { BookingIcon, HomeIcon, ProfileIcon } from "@/constants/icons";

type TabBarProps = {
  state: any;
  navigation: any;
};

const TabBar: React.FC<TabBarProps> = ({ state, navigation }) => {
  const { setIsModifying } = useBooking();
  const pathname = usePathname();
  console.log("pathname:", pathname);

  const isTabBarVisible = !(
    pathname.includes("profile/") ||
    pathname.includes("booking/") ||
    pathname.includes("booking/index")
  );
  console.log("isTabBarVisible:", isTabBarVisible);
  console.log(
    "con",
    pathname.includes("booking/") && pathname.includes("booking/index"),
  );
  console.log("con2", pathname.includes("profile/"));

  const renderTab = (
    label: string,
    icon: React.ReactNode,
    routeName: Href,
    onAfterPress?: () => void,
  ) => {
    const isFocused =
      typeof routeName === "string" &&
      routeName.includes(state.routes[state.index].name.split("/")[0]);

    const onPress = () => {
      if (!isFocused) {
        onAfterPress?.();
        router.push(routeName);
      }
    };

    const iconBackgroundColor = isFocused ? "#a5d4ef" : "transparent";

    return (
      <TouchableOpacity
        key={
          typeof routeName === "string" ? routeName : JSON.stringify(routeName)
        }
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        onPress={onPress}
        className="flex-1 items-center p-4"
      >
        <View className="items-center">
          <View
            style={{
              height: 36,
              width: 64,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 100,
              paddingVertical: 16,
              backgroundColor: iconBackgroundColor,
            }}
          >
            {icon}
          </View>
          <Text
            className={`mt-1 text-xs ${isFocused ? "font-bold font-roboto-700" : "font-normal font-roboto-400"} text-[#333]`}
          >
            {label}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    isTabBarVisible && (
      <View className="h-15 flex-row bg-white">
        {renderTab("Home", <HomeIcon />, "/home")}
        {renderTab("Booking", <BookingIcon />, "/booking", () =>
          setIsModifying(false),
        )}
        {renderTab("Profile", <ProfileIcon />, "/profile")}
      </View>
    )
  );
};

export default TabBar;
