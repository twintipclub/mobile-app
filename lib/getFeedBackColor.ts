import { colors } from "@/constants/constants";

export const getFeedBackColor = (
  isValid: boolean,
  isInValid: boolean,
  baseColor: string = "#000",
) => {
  if (isValid) return colors.success[500];
  else if (isInValid) return colors.error[500];
  else return baseColor;
};
