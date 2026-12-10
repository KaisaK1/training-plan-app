import { StrengthSessionExerciseResponse } from "@/client";

type SetGroup = { count: number; reps: number | null; weightKg: number | null };

export const groupSets = (
  sets: StrengthSessionExerciseResponse["sets"] = [],
): SetGroup[] =>
  (sets ?? []).reduce<SetGroup[]>((groups, set) => {
    const reps = set.reps ?? null;
    const weightKg = set.weightKg && set.weightKg > 0 ? set.weightKg : null;
    const last = groups[groups.length - 1];

    if (last && last.reps === reps && last.weightKg === weightKg) {
      last.count += 1;
    } else {
      groups.push({ count: 1, reps, weightKg });
    }
    return groups;
  }, []);

export const formatGroup = ({ count, reps, weightKg }: SetGroup) => {
  let text = `${count} × ${reps ?? "–"}`;
  if (weightKg != null) text += ` · ${weightKg} kg`;
  return text;
};

export const parseMuscleGroups = (value?: string | null) =>
  (value ?? "")
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean);
