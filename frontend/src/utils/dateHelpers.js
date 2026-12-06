/**
 * Returns the full English month name for a 0-based month (0 = January).
 */
export function getMonthName(month) {
  return new Intl.DateTimeFormat('en-US', { month: 'long' }).format(
    new Date(2027, month, 1)
  );
}

/**
 * Returns a flat array of all dates to display for a given month.
 * Each date covers from the Monday of the 1st's week to the Sunday of the last day's week.
 *
 * @param {number} year
 * @param {number} month - 0-based (0 = January)
 * @returns {{ day, isCurrentMonth }[]}
 */
export function getMonthCalendarDates(year, month) {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  // Day of week: 0=Sun, 1=Mon, ..., 6=Sat
  const firstDayWeekday = firstDayOfMonth.getDay();
  // How many days to go back to reach Monday (weekday 1)
  const daysToMonday = (firstDayWeekday - 1 + 7) % 7;

  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - daysToMonday);

  // How many days to go forward to reach Sunday (weekday 0)
  const lastDayWeekday = lastDayOfMonth.getDay();
  const daysToSunday = (7 - lastDayWeekday) % 7;

  const endDate = new Date(lastDayOfMonth);
  endDate.setDate(endDate.getDate() + daysToSunday);

  const result = [];
  const current = new Date(startDate);
  while (current <= endDate) {
    const d = new Date(current);
    result.push({
      // date: d,
      day: d.getDate(),
      isCurrentMonth: d.getMonth() === month,
      // year: d.getFullYear(),
      // month: d.getMonth(),
    });
    current.setDate(current.getDate() + 1);
  }

  return result;
}
