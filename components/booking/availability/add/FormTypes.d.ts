import dayjs from "dayjs";
import { Day } from "../../days";
import { TimingType } from "../../timing";

export type ClassType = "any" | "alpine" | "freestyle";

export interface FormValues {
  classType: ClassType;
  fromDate: dayjs.Dayjs;
  toDate: dayjs.Dayjs;
  repeatable: boolean;
  days: Day[];
  timings: TimingType;
  level: string;
  studentsNum: string;
}
