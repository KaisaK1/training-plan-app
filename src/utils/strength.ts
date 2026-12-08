import { StrengthSessionExerciseResponse } from "@/client";

export const getExerciseSummary = (
  exercise: StrengthSessionExerciseResponse,
) => {
  const sets = exercise.sets ?? [];
  if (sets.length === 0) return "";

  const reps = sets.map((set) => set.reps);
  const weights = sets.map((set) => set.weightKg);

  const allSameReps = reps.every((rep) => rep === reps[0]);
  const allSameWeight = weights.every((weight) => weight === weights[0]);

  let summary = `${sets.length} × `;
  summary += allSameReps ? reps[0] : reps.join("/");

  if (allSameWeight && weights[0] != null && weights[0] > 0) {
    summary += ` · ${weights[0]} kg`;
  } else if (weights.some((weight) => weight != null && weight > 0)) {
    summary += ` · ${weights.join("/")} kg`;
  }

  return summary;
};

export const parseMuscleGroups = (value?: string | null) =>
  (value ?? "")
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean);
