import { AppText } from "../AppText";
import { View } from "react-native";
import { NumberField, FormField } from "../Form";
import Stepper from "./Stepper";
import { Colors } from "@/constants";
import { IconButton } from "../Button";
import { styles } from "./ExerciseCard.styles";
import { Card } from "../Card";
import { StrengthPlanExerciseFormData } from "../CreateStrengthPlanForm";

interface PlanExerciseCardProps {
  exercise: StrengthPlanExerciseFormData;
  onChange: (patch: Partial<StrengthPlanExerciseFormData>) => void;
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
              value={exercise.targetSets}
              onChange={(targetSets) => onChange({ targetSets })}
            />
          </FormField>
        </View>
        <View style={{ flex: 1 }}>
          <FormField label="Reps">
            <Stepper
              label="reps"
              value={exercise.targetReps}
              onChange={(targetReps) => onChange({ targetReps })}
            />
          </FormField>
        </View>
      </View>

      <FormField label="Weight (kg, optional)">
        <NumberField
          decimal
          value={exercise.targetWeightKg}
          onChange={(targetWeightKg) => onChange({ targetWeightKg })}
          placeholder="Enter weight"
        />
      </FormField>
    </Card>
  );
}
