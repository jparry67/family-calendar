/**
 * Returns the full English month name for a 1-based month (1 = January).
 */
export function getMonthName(month) {
  const d = new Date(2027, month - 1, 1);
  return new Intl.DateTimeFormat('en-US', { month: 'long' }).format(d);
}
