// hooks/useStrengthPlanForm.ts
import {
  ExerciseResponse,
  StrengthPlanExerciseResponse,
  StrengthPlanService,
} from "@/client";
import { useEffect, useState } from "react";
import { useFetch } from "@/hooks/useFetch";

export interface PlanExerciseDraft {
  externalId?: string; // set only for exercises already saved in the plan
  exerciseExternalId: string;
  name: string;
  muscleGroup?: string;
  sets: number;
  reps: number;
  weightKg?: number;
}

type PlanExerciseResponse = StrengthPlanExerciseResponse & {
  exerciseExternalId: string;
  muscleGroup?: string;
};

const toDraft = (e: PlanExerciseResponse): PlanExerciseDraft => ({
  externalId: e.externalId,
  exerciseExternalId: e.exerciseExternalId,
  name: e.name,
  muscleGroup: e.muscleGroup ?? "",
  sets: e.sets,
  reps: e.reps,
  weightKg: e.weightKg ?? undefined,
});

export function useStrengthPlanForm(planId?: string) {
  const [name, setName] = useState("");
  const [exercises, setExercises] = useState<PlanExerciseDraft[]>([]);

  const { data: plan, loading } = useFetch(
    () => StrengthPlanService.getStrengthPlanByExternalId(planId!),
    { enabled: !!planId, key: planId },
  );

  // one-time form initialisation from the server
  useEffect(() => {
    if (!plan) return;
    setName(plan.name);
    setExercises(
      ((plan.exercises ?? []) as PlanExerciseResponse[]).map(toDraft),
    );
  }, [plan]);

  const addExercise = (exercise: ExerciseResponse) =>
    setExercises((cur) =>
      cur.some((x) => x.exerciseExternalId === exercise.externalId)
        ? cur
        : [
            ...cur,
            {
              exerciseExternalId: exercise.externalId,
              name: exercise.name,
              muscleGroup: exercise.muscleGroup ?? "",
              sets: 3,
              reps: 10,
            },
          ],
    );

  const updateExercise = (id: string, patch: Partial<PlanExerciseDraft>) =>
    setExercises((cur) =>
      cur.map((x) => (x.exerciseExternalId === id ? { ...x, ...patch } : x)),
    );

  const removeExercise = (id: string) =>
    setExercises((cur) => cur.filter((x) => x.exerciseExternalId !== id));

  const toRequest = () => ({
    name: name.trim(),
    exerciseRequests: exercises.map((x, position) => ({
      ...(x.externalId ? { externalId: x.externalId } : {}),
      exerciseExternalId: x.exerciseExternalId,
      targetSets: x.sets,
      targetReps: x.reps,
      targetWeightKg: x.weightKg,
      position,
    })),
  });

  return {
    name,
    setName,
    exercises,
    loading,
    canSave: name.trim() !== "" && exercises.length > 0,
    addExercise,
    updateExercise,
    removeExercise,
    toRequest,
  };
}
