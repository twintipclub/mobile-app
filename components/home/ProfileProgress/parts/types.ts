import { ImageSourcePropType } from "react-native";

export interface ProfileProgressProps {
  name: string;
  pointsLeft: number;
  level: number;
  profileImage: ImageSourcePropType;
  progress: number; // 0 to 1, where 1 is 100%
  color?: string;
}
