import { useEffect } from "react";
import { Controller, useFormState, useWatch } from "react-hook-form";
import { AppText } from "../AppText";
import { useForm, useSheet } from "@/hooks";
import { ExerciseResponse, StrengthPlanResponse } from "@/client";
import { pluralize } from "@/utils";
import {
  getStrengthPlanSchema,
  StrengthPlanFormData,
} from "./strengthPlanSchema";
import { FormField, TextField } from "../Form";
import { ScreenSection } from "../Screen";
import { PlanExerciseCard } from "../ExerciseCard";
import { Button } from "../Button";
import { ExercisePicker } from "../ExercisePicker";

interface CreateStrengthPlanFormProps {
  saving?: boolean;
  editablePlan?: StrengthPlanResponse;
  onSave: (data: StrengthPlanFormData) => Promise<void>;
}

export default function CreateStrengthPlanForm({
  saving,
  editablePlan,
  onSave,
}: CreateStrengthPlanFormProps) {
  const picker = useSheet();

  const defaultValues = {
    name: editablePlan?.name ?? "",
    exerciseRequests: (editablePlan?.exercises ?? []).map(
      (exercise, index) => ({
        externalId: exercise.externalId,
        exerciseExternalId: exercise.exercise.externalId,
        name: exercise.exercise.name,
        muscleGroup: exercise.exercise.muscleGroup ?? "",
        targetSets: exercise.sets,
        targetReps: exercise.reps,
        targetWeightKg: exercise.weightKg ?? undefined,
        position: exercise.position ?? index,
      }),
    ),
  };

  const { control, handleSubmit, reset, setValue, getValues } = useForm({
    schema: getStrengthPlanSchema(),
    defaultValues,
    onSubmit: (data) => onSave(data),
  });

  const { errors, isSubmitting } = useFormState({ control });

  useEffect(() => {
    reset(defaultValues);
  }, [editablePlan, reset]);

  const exercises =
    useWatch({
      control,
      name: "exerciseRequests",
    }) ?? [];

  const addExercise = (exercise: ExerciseResponse) => {
    const current = getValues("exerciseRequests");

    if (
      current.some((item) => item.exerciseExternalId === exercise.externalId)
    ) {
      return;
    }

    setValue(
      "exerciseRequests",
      [
        ...current,
        {
          exerciseExternalId: exercise.externalId,
          name: exercise.name,
          muscleGroup: exercise.muscleGroup ?? "",
          targetSets: 3,
          targetReps: 10,
          targetWeightKg: undefined,
          position: current.length,
        },
      ],
      { shouldValidate: true, shouldDirty: true },
    );
  };

  const updateExercise = (
    exerciseExternalId: string,
    patch: Partial<(typeof exercises)[number]>,
  ) => {
    setValue(
      "exerciseRequests",
      getValues("exerciseRequests").map((exercise) =>
        exercise.exerciseExternalId === exerciseExternalId
          ? { ...exercise, ...patch }
          : exercise,
      ),
      { shouldValidate: true, shouldDirty: true },
    );
  };

  const removeExercise = (exerciseExternalId: string) => {
    setValue(
      "exerciseRequests",
      getValues("exerciseRequests")
        .filter(
          (exercise) => exercise.exerciseExternalId !== exerciseExternalId,
        )
        .map((exercise, index) => ({
          ...exercise,
          position: index,
        })),
      { shouldValidate: true, shouldDirty: true },
    );
  };

  return (
    <>
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <FormField label="Plan name" error={errors.name?.message}>
            <TextField
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="e.g. Push day"
            />
          </FormField>
        )}
      />

      <ScreenSection
        title="Exercises"
        gap={10}
        action={
          <AppText variant="caption">
            {pluralize(exercises.length, "exercise")}
          </AppText>
        }
      >
        {exercises.map((exercise) => (
          <PlanExerciseCard
            key={exercise.exerciseExternalId}
            exercise={exercise}
            onChange={(patch) =>
              updateExercise(exercise.exerciseExternalId, patch)
            }
            onRemove={() => removeExercise(exercise.exerciseExternalId)}
          />
        ))}

        <Button
          title="+ Add exercise"
          variant="dashed"
          fullWidth
          onPress={() => picker.open()}
        />

        {errors.exerciseRequests?.message && (
          <AppText variant="caption" color="error">
            {errors.exerciseRequests.message}
          </AppText>
        )}
      </ScreenSection>

      <ScreenSection gap={10}>
        <Button
          title={editablePlan ? "Save changes" : "Save plan"}
          fullWidth
          loading={saving || isSubmitting}
          disabled={saving || isSubmitting}
          onPress={handleSubmit}
        />
      </ScreenSection>

      <ExercisePicker
        visible={picker.visible}
        excludeIds={exercises.map((exercise) => exercise.exerciseExternalId)}
        onClose={picker.close}
        onPick={addExercise}
      />
    </>
  );
}
