import { Colors } from "@/constants/theme";
import { ActivityResponse } from "@/client";

export const Months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const Weekdays = ["M", "T", "W", "T", "F", "S", "S"];

export type HrZoneId = "Z1" | "Z2" | "Z3" | "Z4" | "Z5" | "Z0";

export const HrZones: { id: HrZoneId; label: string; color: string }[] = [
  { id: "Z1", label: "Recovery", color: Colors.recovery },
  { id: "Z2", label: "Endurance", color: Colors.endurance },
  { id: "Z3", label: "Tempo", color: Colors.tempo },
  { id: "Z4", label: "Threshold", color: Colors.threshold },
  { id: "Z5", label: "Maximum", color: Colors.error },
  { id: "Z0", label: "No Zone", color: Colors.noZone },
];

export const Sports: Record<
  ActivityResponse.activityType,
  { label: string; color: string }
> = {
  RUNNING: { label: "Running", color: Colors.run },
  CYCLING: { label: "Cycling", color: Colors.badgeText },
  XC_SKIING: { label: "XC skiing", color: Colors.ski },
  STRENGTH_TRAINING: { label: "Strength", color: Colors.strength },
  WALKING: { label: "Walking", color: Colors.walk },
  HIKING: { label: "Hiking", color: Colors.hike },
  SWIMMING: { label: "Swimming", color: Colors.swim },
  OTHER: { label: "Other", color: Colors.other },
};

export type PwrZoneId = "Z1" | "Z2" | "Z3" | "Z4" | "Z5" | "Z6" | "Z7";

export const PwrZones: { id: PwrZoneId; label: string; color: string }[] = [
  { id: "Z1", label: "Recovery", color: Colors.recovery },
  { id: "Z2", label: "Endurance", color: Colors.endurance },
  { id: "Z3", label: "Tempo", color: Colors.tempo },
  { id: "Z4", label: "Threshold", color: Colors.threshold },
  { id: "Z5", label: "VO2 Max", color: Colors.error },
  { id: "Z6", label: "Anaerobic", color: Colors.anaerobic },
  { id: "Z7", label: "Neuromuscular", color: Colors.neuromuscular },
];

export const RacePriorityColors = {
  A: { color: Colors.ink, textColor: Colors.white },
  B: { color: Colors.subtitle, textColor: Colors.white },
  C: { color: Colors.track, textColor: Colors.ink },
} as const;

export const MUSCLE_GROUPS = [
  "Chest",
  "Back",
  "Shoulders",
  "Biceps",
  "Triceps",
  "Forearms",
  "Quadriceps",
  "Hamstrings",
  "Glutes",
  "Calves",
  "Core",
] as const;
