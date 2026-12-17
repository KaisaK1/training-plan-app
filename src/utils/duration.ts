import { pad } from "@/utils/date";

export type DurationParts = { hours: string; minutes: string; seconds: string };

export const formatDuration = (seconds: number | undefined) => {
  const total = Math.round(seconds ?? 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s.toString().padStart(2, "0")}s`;
  return `${s}s`;
};

export const calculateSessionDuration = (
  startedAt?: string | null,
  endedAt?: string | null,
): string => {
  if (!startedAt || !endedAt) return "";
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();
  const diffMs = end - start;

  return Number.isNaN(diffMs) || diffMs < 0
    ? ""
    : formatDuration(diffMs / 1000);
};
