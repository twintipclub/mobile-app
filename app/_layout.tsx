import "@/global.css";
import { useEffect } from "react";
import { Stack } from "expo-router";
import {
  Roboto_100Thin,
  Roboto_100Thin_Italic,
  Roboto_300Light,
  Roboto_300Light_Italic,
  Roboto_400Regular,
  Roboto_400Regular_Italic,
  Roboto_500Medium,
  Roboto_500Medium_Italic,
  Roboto_700Bold,
  Roboto_700Bold_Italic,
  Roboto_900Black,
  Roboto_900Black_Italic,
  useFonts,
} from "@expo-google-fonts/roboto";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
// Date Picker Specific
import { en, registerTranslation } from "react-native-paper-dates";
// Reanimated Configuration override
import {
  ReanimatedLogLevel,
  configureReanimatedLogger,
} from "react-native-reanimated";
import Providers from "@/components/Providers";

// This is the default configuration
configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

registerTranslation("en", en);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "roboto-100": Roboto_100Thin,
    "roboto-100i": Roboto_100Thin_Italic,
    "roboto-300": Roboto_300Light,
    "roboto-300i": Roboto_300Light_Italic,
    "roboto-400": Roboto_400Regular,
    "roboto-400i": Roboto_400Regular_Italic,
    "roboto-500": Roboto_500Medium,
    "roboto-500i": Roboto_500Medium_Italic,
    "roboto-700": Roboto_700Bold,
    "roboto-700i": Roboto_700Bold_Italic,
    "roboto-900": Roboto_900Black,
    "roboto-900i": Roboto_900Black_Italic,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" animated hidden={false} />
      <Providers>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="otp/email" />
          <Stack.Screen name="otp/phone" />
          <Stack.Screen name="fill-user-info" />
          <Stack.Screen name="profile-created" />
          <Stack.Screen name="child/create-account" />
          <Stack.Screen name="child/assessment" />
          <Stack.Screen name="child/profile-created" />
          <Stack.Screen name="user/reviews" />
          <Stack.Screen name="user/certifications/index" />
          <Stack.Screen name="user/certifications/upload" />
        </Stack>
      </Providers>
    </>
  );
}
