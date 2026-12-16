import { useState } from "react";
import { View } from "react-native";
import {
  AppText,
  BackButton,
  Card,
  Screen,
  ScreenHeader,
  ScreenSection,
  Select,
} from "@/components";
import { useFetch } from "@/hooks";
import { ExerciseResponse, ExerciseService, ActivityResponse } from "@/client";
import { Colors, Sports } from "@/constants";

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
          {selectedSport === "STRENGTH_TRAINING" &&
            exercises
              ?.filter(
                (exercise) =>
                  exercise.prWeight != null && exercise.prWeight > 0,
              )
              .map((exercise) => (
                <Card key={exercise.externalId}>
                  <View style={{ flex: 1 }}>
                    <AppText variant="title">{exercise.name}</AppText>
                  </View>

                  <View style={{ alignItems: "flex-end" }}>
                    <AppText variant="title">{exercise.prWeight} kg</AppText>

                    <AppText variant="caption">{exercise.prReps} reps</AppText>
                  </View>
                </Card>
              ))}
        </ScreenSection>
      </>
    </Screen>
  );
}
