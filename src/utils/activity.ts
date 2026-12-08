import { formatDuration } from "./duration";
import { ActivityResponse } from "@/client";
import { Sports } from "@/constants";
import { Stat } from "@/components";

export const getActivityStats = (a: ActivityResponse): Stat[] => {
  const bpm = (v?: number | null) => (v != null ? `${v} bpm` : "–");
  return [
    { label: "Duration", value: formatDuration(a.movingTime) },
    a.distance
      ? { label: "Distance", value: `${(a.distance / 1000).toFixed(2)} km` }
      : null,
    { label: "Avg HR", value: bpm(a.avgHeartRate) },
    { label: "Max HR", value: bpm(a.maxHeartRate) },
    a.avgSpeed
      ? { label: "Avg speed", value: `${(a.avgSpeed * 3.6).toFixed(1)} km/h` }
      : null,
    a.avgPower != null
      ? { label: "Avg power", value: `${a.avgPower} W` }
      : null,
  ].filter((s): s is Stat => s !== null);
};

export const getSport = (type?: string | null) =>
  Sports[(type ?? "OTHER") as ActivityResponse.activityType] ?? Sports.OTHER;
