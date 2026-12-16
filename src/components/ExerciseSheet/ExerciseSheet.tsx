import { ExerciseResponse } from "@/client";
import { BottomSheet, SheetHeader } from "../BottomSheet";
import { MuscleMap } from "../MuscleMap";
import { calculateMuscleGroupSets } from "@/utils";
import { ScreenSection } from "../Screen";
import { StatisticsCard } from "../StatisticsCard";
import { View } from "react-native";

interface ExerciseSheetProps {
  visible: boolean;
  exercise: ExerciseResponse | null;
  lastSessionWeightKg: number | null;
  lastSessionReps: number | null;
  onClose: () => void;
}

export default function ExerciseSheet({
  visible,
  exercise,
  lastSessionWeightKg,
  lastSessionReps,
  onClose,
}: ExerciseSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <>
        <SheetHeader title={exercise?.name} onClose={onClose} />

        {exercise && (
          <MuscleMap
            muscleGroupSets={calculateMuscleGroupSets(exercise.muscleGroup)}
          />
        )}

        <ScreenSection>
          <View style={{ flexDirection: "row", gap: 10 }}>
            {exercise?.prWeight !== 0 && (
              <StatisticsCard
                label="Best"
                value={
                  exercise?.prWeight != null ? `${exercise.prWeight} kg` : "-"
                }
                sub={
                  exercise?.prReps != null
                    ? `${exercise.prReps} reps`
                    : undefined
                }
              />
            )}
            {lastSessionWeightKg !== 0 && (
              <StatisticsCard
                label="Latest"
                value={
                  lastSessionWeightKg != null
                    ? `${lastSessionWeightKg} kg`
                    : "-"
                }
                sub={
                  lastSessionReps != null
                    ? `${lastSessionReps} reps`
                    : undefined
                }
              />
            )}
          </View>
        </ScreenSection>
      </>
    </BottomSheet>
  );
}
