import { ImageSourcePropType } from "react-native";

export interface MyBooking {
  id: string | number;
  class: string;
  time: string;
  label?: string;
  level: string | number;
  location: string;
  coach: {
    id: string | number;
    avatar: ImageSourcePropType;
    firstName: string;
    lastName: string;
    languages: string;
  };
  children: {
    id: string | number;
    avatar: ImageSourcePropType;
  }[];
}
