import { useState } from "react";
import { View } from "react-native";
import {
  AppText,
  BackButton,
  Card,
  EmptyState,
  Screen,
  ScreenHeader,
  ScreenSection,
  Select,
} from "@/components";
import { useFetch } from "@/hooks";
import { ExerciseResponse, ExerciseService, ActivityResponse } from "@/client";
import { Colors, Sports } from "@/constants";
import { formatDayLabel, parseLocalDate } from "@/utils";

export default function PersonalRecordsScreen() {
  const [selectedSport, setSelectedSport] = useState<
    ActivityResponse.activityType | ""
  >(ActivityResponse.activityType.STRENGTH_TRAINING);

  const { data: exercises, refetch } = useFetch<ExerciseResponse[]>(
    () => ExerciseService.getExercises(),
    {
      refetchOnFocus: true,
    },
  );

  const sportOptions = Object.entries(Sports).map(([value, sport]) => ({
    value: value as ActivityResponse.activityType,
    label: sport.label,
  }));

  const records = (exercises ?? [])
    .filter((exercise) => exercise.prWeight != null && exercise.prWeight > 0)
    .sort((a, b) => (b.prWeight ?? 0) - (a.prWeight ?? 0));

  const estimateOneRepMax = (weight: number, reps: number) =>
    reps <= 1 ? weight : Math.round(weight * (1 + reps / 30));

  return (
    <Screen onRefresh={refetch}>
      <>
        <ScreenHeader title="Personal records" left={<BackButton />} />

        <Select
          label=""
          value={selectedSport}
          options={sportOptions}
          onChange={setSelectedSport}
          style={{ backgroundColor: Colors.card, height: 60 }}
          disabled //ToDo - remove when other sports have support
        />

        <ScreenSection gap={5}>
          {selectedSport === "STRENGTH_TRAINING" && (
            <>
              {exercises && records.length === 0 && (
                <EmptyState
                  title="No records yet"
                  message="Finish a workout and your best sets show up here."
                />
              )}

              {records.map((exercise) => {
                const weight = exercise.prWeight ?? 0;
                const reps = exercise.prReps ?? 0;
                return (
                  <Card key={exercise.externalId}>
                    <View style={{ flex: 1 }}>
                      <AppText variant="title">{exercise.name}</AppText>
                      {exercise.prAchievedAt && (
                        <AppText variant="caption">
                          {formatDayLabel(
                            parseLocalDate(exercise.prAchievedAt),
                            { year: true },
                          )}
                        </AppText>
                      )}
                    </View>

                    <View style={{ alignItems: "flex-end" }}>
                      <AppText variant="title">
                        {weight} kg × {reps}
                      </AppText>
                      {reps > 0 && (
                        <AppText variant="caption">
                          Est. 1RM {estimateOneRepMax(weight, reps)} kg
                        </AppText>
                      )}
                    </View>
                  </Card>
                );
              })}
            </>
          )}
        </ScreenSection>
      </>
    </Screen>
  );
}
