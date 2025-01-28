import { ImageProps } from "react-native";
import dayjs from "dayjs";
import { Day } from "../days";
import { TimingType } from "../timing";

export type ClassType = "group" | "private";

export interface Child {
  id: string;
  name: string;
  level: number;
  image: ImageProps;
  isAttending?: boolean;
}

export interface FormValues {
  classType: ClassType;
  fromDate: dayjs.Dayjs;
  toDate: dayjs.Dayjs;
  repeatable: boolean;
  days: Day[];
  timings: TimingType;
  attendedChildren: Child[];
}
