import { ExerciseRequest } from "@/client";
import { useState } from "react";
import { ScrollView } from "react-native";
import { FormField, TextField } from "../Form";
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
  const [equipment, setEquipment] = useState("");
  const [description, setDescription] = useState("");

  const toggleGroup = (g: string) =>
    setGroups((cur) =>
      cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g],
    );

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

      <FormField label="Equipment">
        <TextField
          value={equipment}
          onChangeText={setEquipment}
          placeholder="e.g. Dumbbell, Barbell, Cable"
        />
      </FormField>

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
            equipment: equipment.trim(),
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
