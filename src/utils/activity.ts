import { formatDuration } from "./duration";
import { ActivityResponse } from "@/client";
import { Sports } from "@/constants";
import { Stat } from "@/components";

export const getActivityStats = (activity: ActivityResponse): Stat[] => {
  const bpm = (value?: number | null) => (value != null ? `${value} bpm` : "–");

  const pace =
    activity.avgSpeed != null && activity.avgSpeed > 0
      ? `${Math.floor(1000 / activity.avgSpeed / 60)}:${String(
          Math.floor((1000 / activity.avgSpeed) % 60),
        ).padStart(2, "0")} min/km`
      : "–";

  return [
    { label: "Duration", value: formatDuration(activity.movingTime) },
    activity.distance
      ? {
          label: "Distance",
          value: `${(activity.distance / 1000).toFixed(2)} km`,
        }
      : null,
    { label: "Avg HR", value: bpm(activity.avgHeartRate) },
    { label: "Max HR", value: bpm(activity.maxHeartRate) },
    activity.activityType === "RUNNING"
      ? { label: "Avg pace", value: pace }
      : activity.avgSpeed != null && activity.avgSpeed > 0
        ? {
            label: "Avg speed",
            value: `${(activity.avgSpeed * 3.6).toFixed(1)} km/h`,
          }
        : null,
    activity.avgPower != null
      ? { label: "Avg power", value: `${activity.avgPower} W` }
      : null,
  ].filter((stat): stat is Stat => stat !== null);
};

export const getSport = (type?: string | null) =>
  Sports[(type ?? "OTHER") as ActivityResponse.activityType] ?? Sports.OTHER;
