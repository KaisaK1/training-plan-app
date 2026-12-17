import { ExerciseRequest } from "@/client";
import { ScrollView } from "react-native";
import { Controller } from "react-hook-form";
import { FormField, Select, TextField } from "../Form";
import { MUSCLE_GROUPS } from "@/constants";
import { Button } from "../Button";
import ChipGroup from "./ChipGroup";
import { useForm } from "@/hooks";
import { exerciseSchema, ExerciseFormData } from "./exerciseSchema";

interface ExerciseCreateFormProps {
  loading: boolean;
  onSubmit: (values: ExerciseRequest) => void;
  onCancel: () => void;
}

export default function ExerciseCreateForm({
  loading,
  onSubmit,
  onCancel,
}: ExerciseCreateFormProps) {
  const { control, handleSubmit } = useForm<ExerciseFormData, ExerciseFormData>(
    {
      schema: exerciseSchema,
      defaultValues: {
        name: "",
        muscleGroup: "",
        equipment: ExerciseRequest.equipment.BODYWEIGHT,
        description: "",
      },
      onSubmit: (values) => onSubmit(values),
    },
  );

  const equipmentOptions = [
    { value: ExerciseRequest.equipment.BARBELL, label: "Barbell" },
    { value: ExerciseRequest.equipment.DUMBBELL, label: "Dumbbell" },
    { value: ExerciseRequest.equipment.MACHINE, label: "Machine" },
    { value: ExerciseRequest.equipment.CABLE, label: "Cable" },
    { value: ExerciseRequest.equipment.SMITH_MACHINE, label: "Smith Machine" },
    { value: ExerciseRequest.equipment.KETTLEBELL, label: "Kettlebell" },
    { value: ExerciseRequest.equipment.MEDICINE_BALL, label: "Medicine Ball" },
    { value: ExerciseRequest.equipment.BODYWEIGHT, label: "Bodyweight" },
    { value: ExerciseRequest.equipment.OTHER, label: "Other" },
  ] as const;

  return (
    <ScrollView
      contentContainerStyle={{ gap: 18 }}
      keyboardShouldPersistTaps="handled"
    >
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <FormField label="Exercise name" error={fieldState.error?.message}>
            <TextField
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="e.g. Cable Fly"
              autoFocus
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="muscleGroup"
        render={({ field, fieldState }) => {
          const selected = field.value
            ? field.value.split(", ").filter(Boolean)
            : [];

          const toggleGroup = (group: string) => {
            const nextGroups = selected.includes(group)
              ? selected.filter((item) => item !== group)
              : [...selected, group];

            field.onChange(nextGroups.join(", "));
          };

          return (
            <FormField
              label="Muscle groups"
              helper="Select all muscle groups involved in this exercise."
              error={fieldState.error?.message}
            >
              <ChipGroup
                options={MUSCLE_GROUPS}
                selected={selected}
                onToggle={toggleGroup}
              />
            </FormField>
          );
        }}
      />

      <Controller
        control={control}
        name="equipment"
        render={({ field }) => (
          <Select
            label="Equipment"
            value={field.value}
            options={[...equipmentOptions]}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        control={control}
        name="description"
        render={({ field }) => (
          <FormField label="Description">
            <TextField
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Describe how to perform the exercise..."
              multiline
              style={{
                height: 110,
                paddingTop: 14,
                textAlignVertical: "top",
              }}
            />
          </FormField>
        )}
      />

      <Button
        title="Create exercise"
        fullWidth
        loading={loading}
        onPress={handleSubmit}
      />

      <Button
        title="Back to library"
        variant="ghost"
        fullWidth
        onPress={onCancel}
        disabled={loading}
      />
    </ScrollView>
  );
}
