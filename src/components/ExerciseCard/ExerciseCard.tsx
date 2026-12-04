import { StrengthSessionExerciseResponse } from "@/client";
import { useEffect, useState } from "react";
import { Pressable, View, Text } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { Ionicons } from "@expo/vector-icons";

import { styles } from "@/components/ExerciseCard/ExerciseCard.styles";
import { SetRowView } from "../SetRowView";
import { SetPatch } from "@/components/SetRowView/SetRowView";

interface ExerciseCardProps {
  exercise: StrengthSessionExerciseResponse;
  defaultExpanded: boolean;
  onChangeSet: (setId: string, patch: SetPatch) => void;
  onCommitSet: (setId: string, patch?: SetPatch) => void;
  onAddSet: () => void;
  onRemoveSet: (setId: string) => void;
  onDeleteExercise: () => void;
}

export default function ExerciseCard({
  exercise,
  defaultExpanded,
  onChangeSet,
  onCommitSet,
  onAddSet,
  onRemoveSet,
  onDeleteExercise,
}: ExerciseCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  useEffect(() => {
    setExpanded(defaultExpanded);
  }, [defaultExpanded]);

  const sets = exercise.sets ?? [];
  const doneCount = sets.filter((s) => s.completed).length;

  const renderRightActions = () => (
    <Pressable
      style={{
        backgroundColor: "#E53935",
        justifyContent: "center",
        alignItems: "center",
        width: 85,
        borderRadius: 16,
        marginBottom: 10,
        marginLeft: 8,
      }}
      onPress={onDeleteExercise}
      accessibilityRole="button"
      accessibilityLabel="Delete exercise"
    >
      <Ionicons name="trash-outline" size={24} color="#FFFFFF" />

      <Text
        style={{
          color: "#FFFFFF",
          fontWeight: "600",
          marginTop: 4,
        }}
      >
        Delete
      </Text>
    </Pressable>
  );

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      rightThreshold={40}
      overshootRight={false}
      friction={2}
    >
      <View style={styles.card}>
        <Pressable
          style={styles.cardHeader}
          onPress={() => setExpanded((e) => !e)}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.exerciseName}>{exercise.exerciseName}</Text>

            <Text style={styles.exerciseSub}>
              {doneCount}/{sets.length} done
            </Text>
          </View>

          <Text style={styles.chevron}>{expanded ? "⌃" : "⌄"}</Text>
        </Pressable>

        {expanded && (
          <>
            <View style={styles.headerLabels}>
              <Text style={[styles.colLabel, { width: 25 }]}>SET</Text>

              <Text style={[styles.colLabel, styles.colCenter]}>KG</Text>

              <Text style={[styles.colLabel, styles.colCenter]}>REPS</Text>

              <View style={{ width: 88 }} />
            </View>

            <View style={{ gap: 8 }}>
              {sets.map((s) => (
                <SetRowView
                  key={s.externalId}
                  row={s}
                  onChange={(patch) => onChangeSet(s.externalId, patch)}
                  onCommit={(patch) => onCommitSet(s.externalId, patch)}
                  onRemove={() => onRemoveSet(s.externalId)}
                />
              ))}
            </View>

            <Pressable
              style={styles.addSet}
              onPress={onAddSet}
              accessibilityRole="button"
            >
              <Text style={styles.addSetText}>+ Add set</Text>
            </Pressable>
          </>
        )}
      </View>
    </Swipeable>
  );
}
