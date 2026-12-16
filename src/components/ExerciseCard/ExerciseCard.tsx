import { StrengthSessionExerciseResponse } from "@/client";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./ExerciseCard.styles";
import { Colors } from "@/constants";
import SetRowView, { SetPatch, SetTableHeader } from "./SetRowView";
import { SwipeableCard } from "../Card";
import { AppText } from "../AppText";
import { Button } from "../Button";
import ProgressionIndicator from "./ProgressIndicator";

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
  useEffect(() => setExpanded(defaultExpanded), [defaultExpanded]);

  const sets = exercise.sets ?? [];
  const done = sets.filter((s) => s.completed).length;

  return (
    <SwipeableCard
      direction="column"
      actions={[
        { title: "Delete", variant: "danger", onPress: onDeleteExercise },
      ]}
    >
      <Pressable
        style={styles.header}
        onPress={() => setExpanded((e) => !e)}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="title">{exercise.exercise.name}</AppText>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <AppText variant="caption">
              {done}/{sets.length} done
            </AppText>

            {(exercise.suggestionType === "DECREASE" ||
              exercise.suggestionType === "INCREASE") && (
              <ProgressionIndicator
                type={exercise.suggestionType}
                previousWeightKg={exercise.previousWeightKg ?? null}
                suggestedWeightKg={
                  exercise.sets?.reduce(
                    (max, set) => Math.max(max, set.weightKg),
                    0,
                  ) ?? 0
                }
              />
            )}
          </View>
        </View>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={Colors.subtitle}
        />
      </Pressable>

      {expanded && (
        <>
          <SetTableHeader />
          <View style={styles.sets}>
            {sets.map((s) => (
              <SetRowView
                key={s.externalId}
                row={s}
                canRemove={sets.length > 1}
                onChange={(patch) => onChangeSet(s.externalId, patch)}
                onCommit={(patch) => onCommitSet(s.externalId, patch)}
                onRemove={() => onRemoveSet(s.externalId)}
              />
            ))}
          </View>
          <Button
            title="+ Add set"
            variant="dashed"
            size="small"
            fullWidth
            onPress={onAddSet}
          />
        </>
      )}
    </SwipeableCard>
  );
}
