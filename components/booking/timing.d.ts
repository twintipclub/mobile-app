import { Day } from "./days";

export type Timing = "full-day" | "morning" | "afternoon";

export type TimingType = Timing | { [Key in Day]?: Timing };
