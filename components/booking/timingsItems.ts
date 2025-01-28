import { Timing } from "./timing";

export interface TimingsItems {
  label: string;
  value: Timing;
  timeRange: string;
}

export const TIMINGS_ITEMS: TimingsItems[] = [
  { label: "Full Day", value: "full-day", timeRange: "8:00 AM - 4:00 PM" },
  { label: "Morning", value: "morning", timeRange: "8:00 AM - 12:00 PM" },
  { label: "Afternoon", value: "afternoon", timeRange: "12:00 PM - 4:00 PM" },
];
