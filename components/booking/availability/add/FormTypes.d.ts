import dayjs from "dayjs";
import { Day } from "../../days";
import { TimingType } from "../../timing";

export type ClassType = "any" | "alpine" | "freestyle";

export interface FormValues {
  fromDate: dayjs.Dayjs;
  toDate: dayjs.Dayjs;
  dates: dayjs.Dayjs[];
  isRange: boolean;
  days: Day[];
  timings: TimingType;
}
