export const convertHoursTo12 = (time: string): string => {
  const [hours, mins] = time.split(":");

  let hour = parseInt(hours);
  const check = hour > 12 ? "am" : "pm";

  let newHour = hour % 12;
  if (newHour === 0) {
    newHour = 12;
  }
  const newTime = `${newHour}${check}`;
  return newTime;
};
