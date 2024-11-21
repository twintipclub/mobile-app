import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { BookingIcon, HomeIcon, ProfileIcon } from "@/constants/icons";

type TabBarProps = {
  state: any;
  navigation: any;
};

const TabBar: React.FC<TabBarProps> = ({ state, navigation }) => {
  const renderTab = (
    label: string,
    icon: React.ReactNode,
    routeName: string,
  ) => {
    const isFocused = state.routes[state.index].name === routeName;

    const onPress = () => {
      if (!isFocused) {
        navigation.navigate(routeName);
      }
    };

    const iconBackgroundColor = isFocused ? "#a5d4ef" : "transparent";

    return (
      <TouchableOpacity
        key={routeName}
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
    <View className="h-15 flex-row bg-white">
      {renderTab("Home", <HomeIcon />, "home/index")}
      {renderTab("Booking", <BookingIcon />, "booking/index")}
      {renderTab("Profile", <ProfileIcon />, "profile")}
    </View>
  );
};

export default TabBar;
