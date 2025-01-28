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

export const useRobotoFonts = () => {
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

  return { loaded, error };
};
