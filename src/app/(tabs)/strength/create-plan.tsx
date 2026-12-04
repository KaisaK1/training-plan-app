import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Colors } from "@/constants";
import { ExerciseLibraryModal } from "@/components";
import {
  StrengthPlanService,
  ExerciseService,
  ExerciseResponse,
  ExerciseRequest,
  StrengthPlanExerciseResponse,
} from "@/client";

type PlanExerciseResponse = StrengthPlanExerciseResponse & {
  exerciseExternalId: string;
  exerciseName: string;
  muscleGroup?: string;
};

type EditableExercise = {
  externalId?: string;
  exerciseExternalId: string;
  name: string;
  muscleGroup?: string;
  targetSets: number;
  targetReps: number;
  targetWeightKg?: number;
  position: number;
};

export default function CreatePlanScreen() {
  const router = useRouter();

  const { externalId } = useLocalSearchParams<{
    externalId?: string;
  }>();

  const isEditing = !!externalId;

  const [name, setName] = useState("");
  const [active, setActive] = useState(true);

  const [exercises, setExercises] = useState<StrengthPlanExerciseResponse[]>(
    [],
  );
  const [availableExercises, setAvailableExercises] = useState<
    ExerciseResponse[]
  >([]);

  const [exerciseModalVisible, setExerciseModalVisible] = useState(false);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const library = await ExerciseService.getExercises();
        setAvailableExercises(library);

        if (!externalId) return;

        const plan =
          await StrengthPlanService.getStrengthPlanByExternalId(externalId);

        setName(plan.name);
        setActive(plan.active);

        const planExercises = plan.exercises as PlanExerciseResponse[];

        setExercises(
          (planExercises ?? []).map((exercise) => ({
            externalId: exercise.externalId,
            exerciseExternalId: exercise.exerciseExternalId,
            name: exercise.name,
            muscleGroup: exercise.muscleGroup ?? "",
            sets: exercise.sets,
            reps: exercise.reps,
            targetWeightKg: exercise.weightKg ?? undefined,
            position: exercise.position ?? 0,
          })),
        );
      } catch (error) {
        console.error("Failed to load strength plan:", error);

        Alert.alert("Error", "Could not load strength plan.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [externalId]);

  const onOpenExerciseLibrary = () => {
    const filtered = availableExercises.filter(
      (exercise) =>
        !exercises.some(
          (selected) => selected.exerciseExternalId === exercise.externalId,
        ),
    );

    setAvailableExercises((current) => current);
    setExerciseModalVisible(true);
  };

  const addExercise = (exercise: ExerciseResponse) => {
    if (
      exercises.some((item) => item.exerciseExternalId === exercise.externalId)
    ) {
      return;
    }

    setExercises((current) => [
      ...current,
      {
        externalId: "",
        exerciseExternalId: exercise.externalId,
        name: exercise.name,
        muscleGroup: exercise.muscleGroup ?? "",
        sets: 3,
        reps: 10,
        targetWeightKg: undefined,
        position: current.length,
      },
    ]);
  };

  const onSelectExercise = async (
    exercise: ExerciseResponse,
  ): Promise<void> => {
    addExercise(exercise);
    setExerciseModalVisible(false);
  };

  const onCreateCustomExercise = async (values: ExerciseRequest) => {
    try {
      const createdExercise = await ExerciseService.createExercise({
        name: values.name,
        muscleGroup: values.muscleGroup,
        equipment: values.equipment,
      });

      addExercise({
        externalId: createdExercise.externalId,
        name: createdExercise.name,
        muscleGroup: createdExercise.muscleGroup ?? "",
      });

      setExerciseModalVisible(false);
    } catch (error) {
      console.error("Create exercise error:", error);
      throw error;
    }
  };

  const updateExercise = (
    exerciseExternalId: string,
    field: keyof EditableExercise,
    value: number | undefined,
  ) => {
    setExercises((current) =>
      current.map((exercise) =>
        exercise.exerciseExternalId === exerciseExternalId
          ? { ...exercise, [field]: value }
          : exercise,
      ),
    );
  };

  const removeExercise = (exerciseExternalId: string) => {
    setExercises((current) =>
      current
        .filter(
          (exercise) => exercise.exerciseExternalId !== exerciseExternalId,
        )
        .map((exercise, index) => ({
          ...exercise,
          position: index,
        })),
    );
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Missing name", "Enter a plan name.");
      return;
    }

    if (exercises.length === 0) {
      Alert.alert("Missing exercises", "Add at least one exercise.");
      return;
    }

    try {
      setSaving(true);

      const request = {
        name: name.trim(),

        exerciseRequests: exercises.map((exercise, index) => ({
          ...(exercise.externalId ? { externalId: exercise.externalId } : {}),

          exerciseExternalId: exercise.exerciseExternalId,
          targetSets: exercise.sets,
          targetReps: exercise.reps,
          targetWeightKg: exercise.weightKg,
          position: index,
        })),
      };

      if (isEditing) {
        await StrengthPlanService.updateStrengthPlan(externalId!, request);
      } else {
        await StrengthPlanService.createStrengthPlan(request);
      }

      Alert.alert(
        "Success",
        isEditing
          ? "Strength plan updated successfully."
          : "Strength plan created successfully.",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ],
      );
    } catch (error) {
      console.error("Failed to save strength plan:", error);

      Alert.alert(
        "Error",
        "Could not save your strength plan. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = () => {
    if (!externalId) return;

    Alert.alert(
      "Deactivate plan",
      "Are you sure you want to deactivate this strength plan?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Deactivate",
          style: "destructive",
          onPress: async () => {
            try {
              await StrengthPlanService.deactivateStrengthPlan(externalId);

              Alert.alert("Success", "Strength plan deactivated.", [
                { text: "OK", onPress: () => router.back() },
              ]);
            } catch (error) {
              console.error("Deactivation failed:", error);

              Alert.alert("Error", "Could not deactivate strength plan.");
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.meta}>Loading strength plan...</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.cancel}>Cancel</Text>
          </Pressable>

          <Text style={styles.title}>
            {isEditing ? "Edit strength plan" : "New strength plan"}
          </Text>

          <View style={{ width: 45 }} />
        </View>

        <Text style={styles.sectionTitle}>Plan name</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g. Push day"
          style={styles.nameInput}
          maxLength={100}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exercises</Text>

          <Text style={styles.meta}>{exercises.length} exercises</Text>
        </View>

        {exercises.map((exercise) => (
          <View
            key={exercise.externalId ?? exercise.exerciseExternalId}
            style={styles.exerciseCard}
          >
            <View style={styles.exerciseHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>

                {!!exercise.muscleGroup && (
                  <Text style={styles.meta}>{exercise.muscleGroup}</Text>
                )}
              </View>

              <Pressable
                onPress={() => removeExercise(exercise.exerciseExternalId)}
              >
                <Text style={styles.remove}>Remove</Text>
              </Pressable>
            </View>

            <View style={styles.controls}>
              <View style={styles.control}>
                <Text style={styles.label}>Sets</Text>

                <View style={styles.counter}>
                  <Pressable
                    onPress={() =>
                      updateExercise(
                        exercise.exerciseExternalId,
                        "targetSets",
                        Math.max(1, exercise.sets - 1),
                      )
                    }
                  >
                    <Text style={styles.counterButton}>−</Text>
                  </Pressable>

                  <Text style={styles.counterValue}>{exercise.sets}</Text>

                  <Pressable
                    onPress={() =>
                      updateExercise(
                        exercise.exerciseExternalId,
                        "targetSets",
                        exercise.sets + 1,
                      )
                    }
                  >
                    <Text style={styles.counterButton}>+</Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.control}>
                <Text style={styles.label}>Reps</Text>

                <View style={styles.counter}>
                  <Pressable
                    onPress={() =>
                      updateExercise(
                        exercise.exerciseExternalId,
                        "targetReps",
                        Math.max(1, exercise.reps - 1),
                      )
                    }
                  >
                    <Text style={styles.counterButton}>−</Text>
                  </Pressable>

                  <Text style={styles.counterValue}>{exercise.reps}</Text>

                  <Pressable
                    onPress={() =>
                      updateExercise(
                        exercise.exerciseExternalId,
                        "targetReps",
                        exercise.reps + 1,
                      )
                    }
                  >
                    <Text style={styles.counterButton}>+</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <Text style={styles.label}>Weight (kg, optional)</Text>

            <TextInput
              style={styles.weightInput}
              keyboardType="decimal-pad"
              placeholder="Enter weight"
              value={exercise.weightKg?.toString() ?? ""}
              onChangeText={(value) => {
                if (value.trim() === "") {
                  updateExercise(
                    exercise.exerciseExternalId,
                    "targetWeightKg",
                    undefined,
                  );
                  return;
                }

                const weight = Number(value.replace(",", "."));

                if (Number.isFinite(weight) && weight >= 0) {
                  updateExercise(
                    exercise.exerciseExternalId,
                    "targetWeightKg",
                    weight,
                  );
                }
              }}
            />
          </View>
        ))}

        <Pressable
          style={styles.addExercise}
          onPress={onOpenExerciseLibrary}
          accessibilityRole="button"
        >
          <Text style={styles.addText}>+ Add exercise</Text>
        </Pressable>

        <Pressable
          style={[styles.saveButton, saving && { opacity: 0.6 }]}
          disabled={saving}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            {saving ? "Saving..." : isEditing ? "Save changes" : "Save plan"}
          </Text>
        </Pressable>

        {isEditing && active && (
          <Pressable
            style={styles.deactivateButton}
            onPress={handleDeactivate}
            disabled={saving}
          >
            <Text style={styles.remove}>Deactivate plan</Text>
          </Pressable>
        )}
      </ScrollView>

      <ExerciseLibraryModal
        visible={exerciseModalVisible}
        exercises={availableExercises.filter(
          (exercise) =>
            !exercises.some(
              (selected) => selected.exerciseExternalId === exercise.externalId,
            ),
        )}
        onClose={() => setExerciseModalVisible(false)}
        onAddExercise={onSelectExercise}
        onCreateExercise={onCreateCustomExercise}
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 80,
    paddingBottom: 40,
    gap: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cancel: {
    color: Colors.subtitle,
    fontSize: 15,
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.ink,
  },
  label: {
    fontSize: 13,
    color: Colors.subtitle,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 15,
    fontSize: 16,
    color: Colors.ink,
    backgroundColor: Colors.card,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.ink,
  },
  meta: {
    fontSize: 13,
    color: Colors.subtitle,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  exerciseCard: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 15,
    gap: 12,
    backgroundColor: Colors.card,
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.ink,
  },
  remove: {
    color: "#D92D20",
    fontWeight: "600",
  },
  controls: {
    flexDirection: "row",
    gap: 20,
  },
  control: {
    flex: 1,
    gap: 8,
  },
  counter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.background,
    padding: 10,
    borderRadius: 10,
  },
  counterButton: {
    fontSize: 23,
    fontWeight: "600",
    color: Colors.ink,
    paddingHorizontal: 8,
  },
  counterValue: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.ink,
  },
  weightInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    color: Colors.ink,
    backgroundColor: Colors.card,
  },
  addExercise: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  addText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.ink,
  },
  saveButton: {
    marginTop: 20,
    backgroundColor: Colors.ink,
    borderRadius: 14,
    padding: 17,
    alignItems: "center",
  },
  saveText: {
    color: Colors.background,
    fontSize: 17,
    fontWeight: "700",
  },
  deactivateButton: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D92D20",
    alignItems: "center",
    justifyContent: "center",
  },
});
