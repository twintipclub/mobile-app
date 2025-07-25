type TimingType = "Morning" | "Afternoon" | "Full Day";

type TimingWithPrice = {
  timing: TimingType;
  price: number;
};

export function getTimingFromTimeRange(
  startTime: string,
  endTime: string
): TimingWithPrice | null {
  if (!startTime || !endTime) return null;

  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [endHour, endMinute] = endTime.split(":").map(Number);

  const start = startHour + startMinute / 60;
  const end = endHour + endMinute / 60;

  let timing: TimingType;
  if (start >= 0 && end <= 12) {
    timing = "Morning";
  } else if (start >= 12 && end <= 16) {
    timing = "Afternoon";
  } else {
    timing = "Full Day";
  }

  const priceMap: Record<TimingType, number> = {
    "Morning": 50,
    "Afternoon": 60,
    "Full Day": 100,
  };

  return {
    timing,
    price: priceMap[timing],
  };
}
