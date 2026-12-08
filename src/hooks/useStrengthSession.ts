// hooks/useStrengthSession.ts: all session state and API calls, no UI
import {
  ExerciseResponse,
  StrengthSessionExerciseResponse,
  StrengthSessionResponse,
  StrengthSessionService,
} from "@/client";
import { withErrorAlert } from "@/utils/alert";
import { useFetch } from "@/hooks/useFetch";
import { SetPatch } from "@/components/SetRowView/SetRowView";
import { Alert } from "react-native";

type SessionExercise = StrengthSessionExerciseResponse;

export function useStrengthSession(sessionId: string) {
  const {
    data: session,
    loading,
    mutate,
  } = useFetch<StrengthSessionResponse>(
    () => StrengthSessionService.getStrengthSession(sessionId),
    { key: sessionId },
  );

  const updateExercise = (
    id: string,
    fn: (e: SessionExercise) => SessionExercise,
  ) =>
    mutate(
      (prev) =>
        prev && {
          ...prev,
          exercises: (prev.exercises ?? []).map((e) =>
            e.externalId === id ? fn(e) : e,
          ),
        },
    );

  const updateSet = (exerciseId: string, setId: string, patch: SetPatch) =>
    updateExercise(exerciseId, (e) => ({
      ...e,
      sets: (e.sets ?? []).map((s) =>
        s.externalId === setId ? { ...s, ...patch } : s,
      ),
    }));

  const commitSet = async (
    exerciseId: string,
    setId: string,
    patch?: SetPatch,
  ) => {
    const set = session?.exercises
      ?.find((e) => e.externalId === exerciseId)
      ?.sets?.find((s) => s.externalId === setId);
    if (!set) return;

    try {
      await StrengthSessionService.updateSet(setId, {
        weightKg: set.weightKg,
        reps: set.reps,
        completed: set.completed,
        ...patch,
      });
    } catch (error) {
      console.error(error);
      // `set` is the pre-toggle value here, so this undoes the optimistic checkmark
      if (patch?.completed !== undefined)
        updateSet(exerciseId, setId, { completed: set.completed });
      Alert.alert(
        "Could not save set",
        "Please check your connection and try again.",
      );
    }
  };

  const addSet = withErrorAlert(async (exercise: SessionExercise) => {
    const next = await StrengthSessionService.addSet(
      sessionId,
      exercise.exerciseExternalId,
    );
    updateExercise(exercise.externalId, (e) => ({
      ...e,
      sets: [...(e.sets ?? []), next],
    }));
  }, "Could not add set");

  const removeSet = withErrorAlert(
    async (exercise: SessionExercise, setId: string) => {
      await StrengthSessionService.removeSet(setId);
      updateExercise(exercise.externalId, (e) => ({
        ...e,
        sets: (e.sets ?? [])
          .filter((s) => s.externalId !== setId)
          .map((s, i) => ({ ...s, setNumber: i + 1 })),
      }));
    },
    "Could not remove set",
  );

  // no alert here: ExercisePicker reports errors once
  const addExercise = async (exercise: ExerciseResponse) => {
    const updated = await StrengthSessionService.addExerciseToSession(
      sessionId,
      exercise.externalId,
    );
    mutate(() => updated);
  };

  const removeExercise = withErrorAlert(async (exercise: SessionExercise) => {
    await StrengthSessionService.removeExerciseFromSession(
      sessionId,
      exercise.exerciseExternalId,
    );
    mutate(
      (prev) =>
        prev && {
          ...prev,
          exercises: (prev.exercises ?? []).filter(
            (e) => e.externalId !== exercise.externalId,
          ),
        },
    );
  }, "Could not remove exercise");

  const finish = () => StrengthSessionService.finishStrengthSession(sessionId);

  const exercises = session?.exercises ?? [];
  const remainingSets = exercises.reduce(
    (sum, e) => sum + (e.sets ?? []).filter((s) => !s.completed).length,
    0,
  );
  const activeIndex = Math.max(
    0,
    exercises.findIndex((e) => e.sets?.some((s) => !s.completed)),
  );

  return {
    session,
    loading,
    exercises,
    remainingSets,
    activeIndex,
    updateSet,
    commitSet,
    addSet,
    removeSet,
    addExercise,
    removeExercise,
    finish,
  };
}
