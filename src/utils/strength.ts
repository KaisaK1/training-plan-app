import {
  StrengthPlanResponse,
  StrengthSessionExerciseResponse,
  StrengthSessionResponse,
  StrengthSessionSetResponse,
} from "@/client";
import { MUSCLE_GROUPS } from "@/constants";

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

export function calculateMuscleGroupSets(
  muscleGroup?: string,
  sets = 1,
): Partial<Record<(typeof MUSCLE_GROUPS)[number], number>> {
  const groupMap = new Map(
    MUSCLE_GROUPS.map((group) => [group.toLowerCase(), group]),
  );

  const result: Partial<Record<(typeof MUSCLE_GROUPS)[number], number>> = {};

  for (const group of muscleGroup?.split(",") ?? []) {
    const normalizedGroup = groupMap.get(group.trim().toLowerCase());

    if (normalizedGroup) {
      result[normalizedGroup] = (result[normalizedGroup] ?? 0) + sets;
    }
  }

  return result;
}

export function calculatePlanMuscleGroupSets(plan: StrengthPlanResponse) {
  const result = Object.fromEntries(
    MUSCLE_GROUPS.map((group) => [group, 0]),
  ) as Record<(typeof MUSCLE_GROUPS)[number], number>;

  for (const exercise of plan.exercises ?? []) {
    const muscleGroups = calculateMuscleGroupSets(
      exercise.exercise.muscleGroup,
      exercise.sets ?? 0,
    );

    for (const [group, sets] of Object.entries(muscleGroups)) {
      result[group as keyof typeof result] += sets;
    }
  }

  return result;
}

export const calculateSessionVolume = (
  session: StrengthSessionResponse,
  mode: "current" | "previous" = "current",
): number =>
  (session.exercises ?? []).reduce((total, exercise) => {
    const exerciseVolume = (exercise.sets ?? [])
      .filter((set) => set.completed)
      .reduce((sum, set) => {
        if (mode === "previous") {
          return set.previousWeightKg != null && set.previousReps != null
            ? sum + set.previousWeightKg * set.previousReps
            : sum;
        }
        return sum + Number(set.weightKg) * set.reps;
      }, 0);

    return total + exerciseVolume;
  }, 0);

export function getExerciseHistory(
  exerciseExternalId: string,
  sessions: StrengthSessionResponse[],
): {
  lastSessionWeightKg: number | null;
  lastSessionReps: number | null;
  lastSessionDate: string | null;
} {
  const relevantSessions = sessions
    .filter((session) => session.endedAt != null)
    .filter((session) =>
      session.exercises?.some(
        (exercise) => exercise.exercise.externalId === exerciseExternalId,
      ),
    )
    .sort(
      (a, b) =>
        new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
    );

  const lastSession = relevantSessions[0];

  if (!lastSession) {
    return {
      lastSessionWeightKg: null,
      lastSessionReps: null,
      lastSessionDate: null,
    };
  }

  const sessionExercise = lastSession.exercises?.find(
    (exercise) => exercise.exercise.externalId === exerciseExternalId,
  );

  const heaviestSet = sessionExercise?.sets
    ?.filter((set) => set.completed)
    .reduce<(typeof sessionExercise.sets)[number] | null>(
      (heaviest, set) =>
        heaviest === null || set.weightKg > heaviest.weightKg ? set : heaviest,
      null,
    );

  return {
    lastSessionWeightKg: heaviestSet?.weightKg ?? null,
    lastSessionReps: heaviestSet?.reps ?? null,
    lastSessionDate: lastSession.startedAt,
  };
}

export const getSetComparison = (
  set: StrengthSessionSetResponse,
): {
  text: string;
  color: "success" | "error" | "subtitle";
} => {
  const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);
  const formatWeight = (diff: number) => `${signed(diff)} kg`;
  const formatReps = (diff: number) =>
    `${signed(diff)} ${Math.abs(diff) === 1 ? "rep" : "reps"}`;

  const { weightKg, reps, previousWeightKg, previousReps } = set;

  if (previousWeightKg == null || previousReps == null) {
    return { text: "—", color: "subtitle" };
  }

  const weightDiff = Number((weightKg - previousWeightKg).toFixed(2));
  const repsDiff = reps - previousReps;

  if (weightDiff !== 0) {
    const text =
      weightDiff > 0 && repsDiff > 0
        ? `${formatWeight(weightDiff)}, ${formatReps(repsDiff)}`
        : formatWeight(weightDiff);
    return { text, color: weightDiff > 0 ? "success" : "error" };
  }

  if (repsDiff !== 0) {
    return {
      text: formatReps(repsDiff),
      color: repsDiff > 0 ? "success" : "error",
    };
  }

  return { text: "=", color: "subtitle" };
};
