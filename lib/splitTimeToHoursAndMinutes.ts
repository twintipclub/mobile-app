export function splitTimeToHoursAndMinutes(timeString: string): {
  hours: number;
  minutes: number;
} {
  const parts = timeString.split(":");

  if (parts.length !== 2) {
    throw new Error("invalid time'");
  }

  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  if (isNaN(hours) || isNaN(minutes)) {
    throw new Error("invalid time");
  }

  if (minutes < 0 || minutes > 59) {
    throw new Error(" invalid time  ");
  }

  return {
    hours: hours,
    minutes: minutes,
  };
}
