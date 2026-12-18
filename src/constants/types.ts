import { Colors } from "@/constants/theme";
import { ActivityResponse } from "@/client";
import type { ExtendedBodyPart } from "react-native-body-highlighter";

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

export type Side = "front" | "back";
const FRONT = ["front"] as const;
const BACK = ["back"] as const;
const BOTH = ["front", "back"] as const;

export const MUSCLES = {
  Chest: { category: "Chest", slug: "chest", sides: FRONT },
  "Upper Back": { category: "Back", slug: "upper-back", sides: BACK },
  "Lower Back": { category: "Back", slug: "lower-back", sides: BACK },
  Trapezius: { category: "Back", slug: "trapezius", sides: BOTH },
  Quadriceps: { category: "Legs", slug: "quadriceps", sides: FRONT },
  Hamstrings: { category: "Legs", slug: "hamstring", sides: BACK },
  Adductors: { category: "Legs", slug: "adductors", sides: BOTH },
  Abductors: { category: "Legs", slug: "gluteal", sides: BACK },
  Calves: { category: "Legs", slug: "calves", sides: BOTH },
  Tibialis: { category: "Legs", slug: "tibialis", sides: FRONT },
  Glutes: { category: "Glutes", slug: "gluteal", sides: BACK },
  "Front Deltoids": { category: "Shoulders", slug: "deltoids", sides: BOTH },
  "Rear Deltoids": { category: "Shoulders", slug: "deltoids", sides: BOTH },
  Deltoids: { category: "Shoulders", slug: "deltoids", sides: BOTH },
  Biceps: { category: "Biceps", slug: "biceps", sides: FRONT },
  Triceps: { category: "Triceps", slug: "triceps", sides: BOTH },
  Forearms: { category: "Forearms", slug: "forearm", sides: BOTH },
  Abs: { category: "Core", slug: "abs", sides: FRONT },
  Obliques: { category: "Core", slug: "obliques", sides: FRONT },
} as const satisfies Record<
  string,
  { category: string; slug: ExtendedBodyPart["slug"]; sides: readonly Side[] }
>;

export const MUSCLE_GROUPS = Object.keys(MUSCLES) as (keyof typeof MUSCLES)[];
