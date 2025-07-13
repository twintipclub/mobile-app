import "@/global.css";
import { Stack } from "expo-router";
import { I18nManager } from "react-native";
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
import SplashScreenComponent from "@/components/common/SplashScreen";
// import ProtectedStack from "@/components/routing/ProtectedStack";
// import PublicStack from "@/components/routing/PublicStack";
// import UnauthenticatedStack from "@/components/routing/UnauthenticatedStack ";
import { useRobotoFonts } from "@/hooks/useRobotoFonts";

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);
// import {
//   PROTECTED_ROUTES,
//   PUBLIC_ROUTES,
//   UNAUTHENTICATED_ROUTES,
// } from "@/constants/routes";

// This is the default configuration
configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

registerTranslation("en", en);

SplashScreen.hide();

export default function RootLayout() {
  const { loaded, error } = useRobotoFonts();

  if (!loaded && !error) {
    return <SplashScreenComponent />;
  }

  return (
    <>
      <StatusBar style="dark" animated hidden={false} />
      <Providers>
        {/* FIXME: the route protection doesn't work */}
        {/* <PublicStack
          screenOptions={{ headerShown: false }}
          screens={PUBLIC_ROUTES}
        />
        <UnauthenticatedStack
          screenOptions={{ headerShown: false }}
          screens={UNAUTHENTICATED_ROUTES}
        />
        <ProtectedStack
          screenOptions={{ headerShown: false }}
          screens={PROTECTED_ROUTES}
        /> */}
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="loading" />
          <Stack.Screen name="otp/auth/email" />
          <Stack.Screen name="otp/auth/phone" />
          <Stack.Screen name="otp/change/email" />
          <Stack.Screen name="otp/change/phone" />
          <Stack.Screen name="fill-user-info" />
          <Stack.Screen name="profile-created" />
          <Stack.Screen name="child/create-account" />
          <Stack.Screen name="child/assessment/[id]" />
          <Stack.Screen name="child/profile-created" />
          <Stack.Screen name="user/[id]" />
          <Stack.Screen name="user/[id]/gallery" />
          <Stack.Screen name="user/[id]/skills" />
          <Stack.Screen name="user/[id]/reviews" />
          <Stack.Screen name="user/certifications/index" />
          <Stack.Screen name="user/certifications/upload" />
        </Stack>
      </Providers>
    </>
  );
}
