import { AppText } from "../AppText";
import { View } from "react-native";
import { NumberField, FormField } from "../Form";
import Stepper from "./Stepper";
import { Colors } from "@/constants";
import { PlanExerciseDraft } from "@/hooks";
import { IconButton } from "../Button";
import { styles } from "./ExerciseCard.styles";
import { Card } from "../Card";

interface PlanExerciseCardProps {
  exercise: PlanExerciseDraft;
  onChange: (patch: Partial<PlanExerciseDraft>) => void;
  onRemove: () => void;
}

export default function PlanExerciseCard({
  exercise,
  onChange,
  onRemove,
}: PlanExerciseCardProps) {
  return (
    <Card direction="column" padding="medium">
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="heading" size="md">
            {exercise.name}
          </AppText>
          {exercise.muscleGroup ? (
            <AppText variant="caption">{exercise.muscleGroup}</AppText>
          ) : null}
        </View>
        <IconButton
          icon="trash-outline"
          color={Colors.error}
          accessibilityLabel={`Remove ${exercise.name}`}
          onPress={onRemove}
        />
      </View>

      <View style={styles.steppers}>
        <View style={{ flex: 1 }}>
          <FormField label="Sets">
            <Stepper
              label="sets"
              value={exercise.sets}
              onChange={(sets) => onChange({ sets })}
            />
          </FormField>
        </View>
        <View style={{ flex: 1 }}>
          <FormField label="Reps">
            <Stepper
              label="reps"
              value={exercise.reps}
              onChange={(reps) => onChange({ reps })}
            />
          </FormField>
        </View>
      </View>

      <FormField label="Weight (kg, optional)">
        <NumberField
          decimal
          value={exercise.weightKg}
          onChange={(weightKg) => onChange({ weightKg })}
          placeholder="Enter weight"
        />
      </FormField>
    </Card>
  );
}
