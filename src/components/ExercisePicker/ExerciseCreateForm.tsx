import { ExerciseRequest } from "@/client";
import { useState } from "react";
import { ScrollView } from "react-native";
import { FormField, Select, TextField } from "../Form";
import { MUSCLE_GROUPS } from "@/constants";
import { Button } from "../Button";
import ChipGroup from "./ChipGroup";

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
  const [name, setName] = useState("");
  const [groups, setGroups] = useState<string[]>([]);
  const [equipment, setEquipment] = useState<ExerciseRequest.equipment>(
    ExerciseRequest.equipment.BODYWEIGHT,
  );
  const [description, setDescription] = useState("");

  const toggleGroup = (g: string) =>
    setGroups((cur) =>
      cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g],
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
      <FormField label="Exercise name *">
        <TextField
          value={name}
          onChangeText={setName}
          placeholder="e.g. Cable Fly"
          autoFocus
        />
      </FormField>

      <FormField
        label="Muscle groups"
        helper="Select all muscle groups involved in this exercise."
      >
        <ChipGroup
          options={MUSCLE_GROUPS}
          selected={groups}
          onToggle={toggleGroup}
        />
      </FormField>

      <Select
        label="Equipment"
        value={equipment}
        options={[...equipmentOptions]}
        onChange={setEquipment}
      />

      <FormField label="Description">
        <TextField
          value={description}
          onChangeText={setDescription}
          placeholder="Describe how to perform the exercise..."
          multiline
          style={{ height: 110, paddingTop: 14, textAlignVertical: "top" }}
        />
      </FormField>

      <Button
        title="Create exercise"
        fullWidth
        loading={loading}
        disabled={!name.trim() || groups.length === 0}
        onPress={() =>
          onSubmit({
            name: name.trim(),
            muscleGroup: groups.join(", "),
            equipment,
            description: description.trim(),
          })
        }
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
