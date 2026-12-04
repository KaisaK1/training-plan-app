import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { ExerciseRequest } from "@/client";
import { Colors } from "@/constants";
import { styles } from "@/components/ExerciseLibraryModal/ExerciseLibraryModal.styles";

type ExerciseCreateFormProps = {
  onCreateExercise: (values: ExerciseRequest) => Promise<void>;
  onCancel: () => void;
};

const MUSCLE_GROUPS = [
  "Chest",
  "Back",
  "Legs",
  "Glutes",
  "Shoulders",
  "Arms",
  "Core",
];

export default function ExerciseCreateForm({
  onCreateExercise,
  onCancel,
}: ExerciseCreateFormProps) {
  const [exerciseName, setExerciseName] = useState("");
  const [muscleGroups, setMuscleGroups] = useState<string[]>(["Chest"]);
  const [equipment, setEquipment] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const toggleMuscleGroup = (group: string) => {
    setMuscleGroups((previous) =>
      previous.includes(group)
        ? previous.filter((item) => item !== group)
        : [...previous, group],
    );
  };

  const handleCreate = async () => {
    if (!exerciseName.trim()) {
      Alert.alert("Missing name", "Enter an exercise name.");
      return;
    }

    try {
      setCreating(true);

      await onCreateExercise({
        name: exerciseName.trim(),
        muscleGroup: muscleGroups.join(", "),
        equipment: equipment.trim(),
        description: description.trim(),
      });
    } catch {
      Alert.alert("Error", "Could not create exercise.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.createContent}
    >
      <Text style={styles.label}>Exercise name *</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. Cable Fly"
        placeholderTextColor="#858585"
        value={exerciseName}
        onChangeText={setExerciseName}
        autoFocus
      />

      <Text style={styles.label}>Muscle groups</Text>

      <Text style={styles.helperText}>
        Select all muscle groups involved in this exercise.
      </Text>

      <View style={styles.categoryGrid}>
        {MUSCLE_GROUPS.map((item) => {
          const selected = muscleGroups.includes(item);

          return (
            <Pressable
              key={item}
              onPress={() => toggleMuscleGroup(item)}
              style={[styles.categoryChip, selected && styles.selectedChip]}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: selected }}
            >
              <Text
                style={[
                  styles.categoryText,
                  selected && styles.selectedChipText,
                ]}
              >
                {selected ? "✓ " : ""}
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Equipment</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. Dumbbell, Barbell, Cable"
        placeholderTextColor="#858585"
        value={equipment}
        onChangeText={setEquipment}
      />

      <Text style={styles.label}>Description</Text>

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Describe how to perform the exercise..."
        placeholderTextColor="#858585"
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />

      <Pressable
        style={[styles.createButton, creating && styles.disabledButton]}
        onPress={handleCreate}
        disabled={creating}
      >
        {creating ? (
          <ActivityIndicator color={Colors.white} />
        ) : (
          <Text style={styles.createButtonText}>Create exercise</Text>
        )}
      </Pressable>

      <Pressable
        style={styles.cancelButton}
        onPress={onCancel}
        disabled={creating}
      >
        <Text style={styles.cancelText}>Back to library</Text>
      </Pressable>
    </ScrollView>
  );
}
