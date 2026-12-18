import { formatDate } from "./date";

export type HealthRange = 7 | 30 | 90;

export function getDateRange(range: HealthRange) {
  const today = new Date();
  const endDate = formatDate(today);

  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - (range - 1),
  );

  return {
    startDate: formatDate(start),
    endDate,
  };
}

export const average = (
  values: (number | null | undefined)[],
): number | null => {
  const nums = values.filter((v): v is number => v != null);

  return nums.length
    ? nums.reduce((sum, value) => sum + value, 0) / nums.length
    : null;
};

export const lastValue = (
  values: (number | null | undefined)[],
): number | null => {
  for (let i = values.length - 1; i >= 0; i--) {
    if (values[i] != null) return values[i]!;
  }

  return null;
};

export const formatSleep = (seconds: number | null | undefined) => {
  if (seconds == null) return "–";
  const totalMinutes = Math.round(seconds / 60);

  return `${Math.floor(totalMinutes / 60)}h ${(totalMinutes % 60)
    .toString()
    .padStart(2, "0")}m`;
};
