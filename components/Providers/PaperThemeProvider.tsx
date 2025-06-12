import { ReactNode } from "react";
import {
  MD3LightTheme as DefaultTheme,
  MD3LightTheme,
  PaperProvider,
} from "react-native-paper";
import { ThemeProp } from "react-native-paper/lib/typescript/types";
import { colors } from "@/constants/constants";

interface Props {
  children: ReactNode;
}

type AppTheme = ThemeProp & {
  colors: {
    // test: string;
  };
};

export const appTheme: AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary[500],
    error: colors.error[500],
    // test: "s",
  },
  fonts: {
    ...MD3LightTheme.fonts,
    default: {
      ...DefaultTheme.fonts.default,
      fontFamily: "roboto-400",
    },
    labelLarge: {
      ...DefaultTheme.fonts.labelLarge,
      fontFamily: "roboto-400",
    },
  },
};

export default function PaperThemeProvider({ children }: Props) {
  return <PaperProvider theme={appTheme}>{children}</PaperProvider>;
}
