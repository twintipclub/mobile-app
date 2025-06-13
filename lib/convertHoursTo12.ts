export const convertHoursTo12 = (time: string): string => {
  const parts = time.split(":");
  const hourString = parts[0];
  const hour24 = parseInt(hourString, 10);

  if (isNaN(hour24) || hour24 < 0 || hour24 > 23) {
    return "Invalid time format";
  }

  const period = hour24 < 12 ? "am" : "pm";

  let hour12 = hour24 % 12;

  if (hour12 === 0) {
    hour12 = 12;
  }

  return `${hour12}${period}`;
};
