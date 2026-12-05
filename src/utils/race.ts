import { RaceResponse } from "@/client";

export const parseRaceDate = (value: string | Date): Date => {
  if (value instanceof Date) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  const parsed = new Date(value);

  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
};

export const getDaysUntil = (value: string | Date): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const raceDate = parseRaceDate(value);

  return Math.round(
    (raceDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
};

export const formatRaceDate = (value: string | Date): string => {
  return parseRaceDate(value).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

export const formatDistance = (meters: number | null | undefined) => {
  if (meters == null || !Number.isFinite(meters)) return "";

  const km = meters / 1000;

  return `${Number(km.toFixed(2))} km`;
};

export const formatGoalTime = (seconds: number | null | undefined) => {
  if (seconds == null || !Number.isFinite(seconds)) return "";

  const totalSeconds = Math.floor(seconds);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, "0");

  return `${hours}:${pad(minutes)}:${pad(remainingSeconds)}`;
};

export const mapActivityType = (type: RaceResponse.type) => {
  const keys: Record<RaceResponse.type, string> = {
    [RaceResponse.type.RUNNING]: "Running",
    [RaceResponse.type.CYCLING]: "Cycling",
    [RaceResponse.type.XC_SKIING]: "XC skiing",
    [RaceResponse.type.SWIMMING]: "Swimming",
    [RaceResponse.type.HIKING]: "Hiking",
    [RaceResponse.type.WALKING]: "Walking",
    [RaceResponse.type.OTHER]: "Other",
    [RaceResponse.type.STRENGTH_TRAINING]: "Strength",
  };

  return keys[type] ?? type;
};
