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
import { ExerciseRequest, ExerciseResponse } from "@/client";
import { styles } from "@/components/ExerciseLibraryModal/ExerciseLibraryModal.styles";
import ExerciseCreateForm from "@/components/ExerciseLibraryModal/ExerciseCreateForm";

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

  const handleAdd = async (exercise: ExerciseResponse) => {
    if (addingId) return;

    try {
      setAddingId(exercise.externalId);
      await onAddExercise(exercise);
    } catch {
      Alert.alert("Error", "Could not add exercise.");
    } finally {
      setAddingId(null);
    }
  };

  const handleClose = () => {
    if (addingId) return;

    setSearch("");
    setCategory("All");
    setShowCreateForm(false);

    onClose();
  };

  const renderExercise = ({ item }: { item: ExerciseResponse }) => {
    return (
      <Pressable
        key={item.externalId}
        style={styles.addExercise}
        onPress={() => handleAdd(item)}
        disabled={!!addingId}
      >
        <View>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.meta}>{item.muscleGroup}</Text>
        </View>
        <Text style={styles.addText}>+ Add</Text>
      </Pressable>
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
          <ExerciseCreateForm
            onCreateExercise={async (values) => {
              await onCreateExercise(values);
              setShowCreateForm(false);
            }}
            onCancel={() => setShowCreateForm(false)}
          />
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
