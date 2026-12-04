import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ExerciseRequest, ExerciseResponse } from "@/client";
import { Colors } from "@/constants";
import {styles} from "@/components/ExerciseLibraryModal/ExerciseLibraryModal.styles";

type ExerciseLibraryModalProps = {
  visible: boolean;
  exercises: ExerciseResponse[];
  onClose: () => void;
  onAddExercise: (exercise: ExerciseResponse) => Promise<void>;
  onCreateExercise: (values: ExerciseRequest) => Promise<void>;
};

const CATEGORIES = [
  "All",
  "Chest",
  "Back",
  "Legs",
  "Glutes",
  "Shoulders",
  "Arms",
  "Core",
];

export default function ExerciseLibraryModal({
  visible,
  exercises,
  onClose,
  onAddExercise,
  onCreateExercise,
}: ExerciseLibraryModalProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [addingId, setAddingId] = useState<string | null>(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [exerciseName, setExerciseName] = useState("");
  const [muscleGroups, setMuscleGroups] = useState<string[]>(["Chest"]);
  const [equipment, setEquipment] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const exerciseMuscles = (exercise.muscleGroup || "")
      .split(",")
      .map((group) => group.trim().toLowerCase());

    const matchesCategory =
      category === "All" || exerciseMuscles.includes(category.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const toggleMuscleGroup = (group: string) => {
    setMuscleGroups((previous) =>
      previous.includes(group)
        ? previous.filter((item) => item !== group)
        : [...previous, group],
    );
  };

  const handleAdd = async (exercise: ExerciseResponse) => {
    if (addingId || creating) return;

    try {
      setAddingId(exercise.externalId);
      await onAddExercise(exercise);
    } catch {
      Alert.alert("Error", "Could not add exercise.");
    } finally {
      setAddingId(null);
    }
  };

  const resetCreateForm = () => {
    setExerciseName("");
    setMuscleGroups(["Chest"]);
    setEquipment("");
    setDescription("");
  };

  const handleCreate = async () => {
    if (!exerciseName.trim()) {
      Alert.alert("Missing name", "Enter an exercise name.");
      return;
    }

    if (muscleGroups.length === 0) {
      Alert.alert("Missing muscle group", "Select at least one muscle group.");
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

      resetCreateForm();
      setShowCreateForm(false);
    } catch {
      Alert.alert("Error", "Could not create exercise.");
    } finally {
      setCreating(false);
    }
  };

  const handleClose = () => {
    if (addingId || creating) return;

    setSearch("");
    setCategory("All");
    setShowCreateForm(false);
    resetCreateForm();

    onClose();
  };

  const renderExercise = ({ item }: { item: ExerciseResponse }) => {
    const isAdding = addingId === item.externalId;

    return (
      <View style={styles.exerciseRow}>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.exerciseDetails}>{item.muscleGroup}</Text>
        </View>

        <Pressable
          style={styles.addButton}
          onPress={() => handleAdd(item)}
          disabled={!!addingId || creating}
          accessibilityRole="button"
          accessibilityLabel={`Add ${item.name}`}
        >
          {isAdding ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Ionicons name="add" size={27} color={Colors.white} />
          )}
        </Pressable>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={handleClose}
    >
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {showCreateForm ? "Create exercise" : "Add exercise"}
          </Text>

          <Pressable onPress={handleClose}>
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>

        {showCreateForm ? (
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
              {CATEGORIES.filter((item) => item !== "All").map((item) => {
                const selected = muscleGroups.includes(item);

                return (
                  <Pressable
                    key={item}
                    onPress={() => toggleMuscleGroup(item)}
                    style={[
                      styles.categoryChip,
                      selected && styles.selectedChip,
                    ]}
                    accessibilityRole="checkbox"
                    accessibilityState={{
                      checked: selected,
                    }}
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
              onPress={() => setShowCreateForm(false)}
              disabled={creating}
            >
              <Text style={styles.cancelText}>Back to library</Text>
            </Pressable>
          </ScrollView>
        ) : (
          <>
            <TextInput
              style={styles.searchInput}
              placeholder="Search exercises"
              placeholderTextColor="#65696D"
              value={search}
              onChangeText={setSearch}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categories}
            >
              {CATEGORIES.map((item) => {
                const selected = category === item;

                return (
                  <Pressable
                    key={item}
                    style={[
                      styles.categoryChip,
                      selected && styles.selectedChip,
                    ]}
                    onPress={() => setCategory(item)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.selectedChipText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <FlatList
              data={filteredExercises}
              keyExtractor={(item) => item.externalId}
              renderItem={renderExercise}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={
                filteredExercises.length === 0 ? styles.emptyList : styles.list
              }
              ListEmptyComponent={
                <Text style={styles.emptyText}>No exercises found.</Text>
              }
            />

            <Pressable
              style={styles.customButton}
              onPress={() => setShowCreateForm(true)}
              disabled={!!addingId}
            >
              <Text style={styles.customButtonText}>
                Create custom exercise
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </Modal>
  );
}
