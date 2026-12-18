import { useState } from "react";
import { Pressable, View } from "react-native";
import {
  ScreenSection,
  Screen,
  ScreenHeader,
  BackButton,
  AppText,
  Button,
  Card,
  BottomSheet,
  MenuGroup,
  MenuItem,
  MuscleMap,
  StatisticsCard,
  MenuButton,
  Badge,
  ExerciseSheet,
} from "@/components";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useFetch } from "@/hooks";
import {
  ExerciseResponse,
  StrengthPlanResponse,
  StrengthPlanService,
  StrengthSessionResponse,
  StrengthSessionService,
} from "@/client";
import {
  calculatePlanMuscleGroupSets,
  calculateSessionDuration,
  calculateSessionVolume,
  formatDayLabel,
  getExerciseHistory,
  parseLocalDate,
} from "@/utils";
import { Colors } from "@/constants";
import { removePlan, useStartSession } from "@/actions";

export default function PlanDetailsScreen() {
  const router = useRouter();
  const startSession = useStartSession();
  const { externalId } = useLocalSearchParams<{ externalId: string }>();
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedExercise, setSelectedExercise] =
    useState<ExerciseResponse | null>(null);
  const [lastSessionWeightKg, setLastSessionWeightKg] = useState<number | null>(
    null,
  );
  const [lastSessionReps, setLastSessionReps] = useState<number | null>(null);
  const [exerciseSheetVisible, setExerciseSheetVisible] = useState(false);

  const handleExercisePress = (
    exercise: ExerciseResponse,
    lastWeight: number | null,
    lastReps: number | null,
  ) => {
    setSelectedExercise(exercise);
    setLastSessionWeightKg(lastWeight);
    setExerciseSheetVisible(true);
    setLastSessionReps(lastReps);
  };

  const handleExerciseSheetClose = () => {
    setExerciseSheetVisible(false);
    setSelectedExercise(null);
  };

  const { data: plan, refetch } = useFetch<StrengthPlanResponse>(
    () => StrengthPlanService.getStrengthPlanByExternalId(externalId),
    { refetchOnFocus: true },
  );

  const { data: sessions } = useFetch<StrengthSessionResponse[]>(
    () => StrengthSessionService.getRecentSessions(externalId, 5),
    { refetchOnFocus: true },
  );

  const handleEdit = () => {
    setMenuVisible(false);

    router.push({
      pathname: "/(tabs)/strength/create-plan",
      params: {
        externalId: externalId,
      },
    });
  };

  const handleDelete = () => {
    setMenuVisible(false);

    if (!plan) return;

    removePlan(plan, refetch, () => {
      router.push("/(tabs)/strength");
    });
  };

  const lastDone = sessions
    ?.filter((session) => session.endedAt != null)
    .sort(
      (a, b) =>
        new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
    )[0];

  const completedSessions = (sessions ?? []).filter(
    (session) => session.endedAt != null,
  );

  const avgMinutes =
    completedSessions.length > 0
      ? Math.round(
          completedSessions.reduce((total, session) => {
            const duration =
              new Date(session.endedAt!).getTime() -
              new Date(session.startedAt).getTime();

            return total + duration / 60000;
          }, 0) / completedSessions.length,
        )
      : null;

  if (!plan) {
    return <AppText variant="caption">Could not load this plan</AppText>;
  }

  return (
    <>
      <Screen
        onRefresh={refetch}
        header={
          <ScreenHeader
            title={plan.name}
            left={<BackButton />}
            right={<MenuButton onPress={() => setMenuVisible(true)} />}
          />
        }
      >
        <ScreenSection>
          <MuscleMap muscleGroupSets={calculatePlanMuscleGroupSets(plan)} />
        </ScreenSection>
        <ScreenSection>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <StatisticsCard
              label="Exercises"
              value={`${plan.exercises?.length}`}
            />
            <StatisticsCard
              label="Last done"
              value={
                lastDone
                  ? formatDayLabel(parseLocalDate(lastDone.startedAt), {
                      weekday: "short",
                    })
                  : "–"
              }
            />
            <StatisticsCard
              label="Avg time"
              value={avgMinutes != null ? `${avgMinutes} min` : "–"}
            />
          </View>
        </ScreenSection>

        <Button
          title={
            plan.activeSessionExternalId ? "Continue session" : "Start session"
          }
          fullWidth
          onPress={() => startSession.run(plan)}
        />

        <ScreenSection
          title="Exercises"
          action={<AppText variant="caption">Target sets × reps</AppText>}
        >
          {plan.exercises?.map((exercise, i) => {
            const history = getExerciseHistory(
              exercise.exercise.externalId,
              sessions ?? [],
            );
            return (
              <Pressable
                key={exercise.externalId}
                onPress={() =>
                  handleExercisePress(
                    exercise.exercise,
                    history.lastSessionWeightKg,
                    history.lastSessionReps,
                  )
                }
              >
                <Card>
                  <View style={{ alignItems: "center" }}>
                    <Badge
                      label={(i + 1).toString()}
                      color={Colors.chip}
                      textColor={Colors.ink}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="title">{exercise.exercise.name}</AppText>
                    <AppText variant="caption" size="xs">
                      {exercise.exercise.muscleGroup}{" "}
                      {history.lastSessionWeightKg != null &&
                      history.lastSessionWeightKg > 0
                        ? `· Last ${history.lastSessionWeightKg} kg`
                        : null}
                    </AppText>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <AppText variant="title">
                      {exercise.sets} × {exercise.reps}
                    </AppText>

                    <AppText variant="caption">
                      {exercise.weightKg != null
                        ? `Base ${exercise.weightKg} kg`
                        : null}
                    </AppText>
                  </View>
                </Card>
              </Pressable>
            );
          })}
        </ScreenSection>

        <ScreenSection title="Recent sessions">
          {sessions === null || sessions.length === 0 ? (
            <AppText size="sm" variant="caption">
              No sessions yet. Start one to see your history here.
            </AppText>
          ) : (
            sessions.map((session) => (
              <Card
                key={session.externalId}
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/strength/session-details",
                    params: { externalId: session.externalId },
                  })
                }
              >
                <View style={{ flex: 1 }}>
                  <AppText variant="title">
                    {formatDayLabel(parseLocalDate(session.startedAt), {
                      weekday: "long",
                    })}
                  </AppText>

                  <AppText variant="caption">
                    {calculateSessionDuration(
                      session.startedAt,
                      session.endedAt,
                    )}
                  </AppText>
                </View>

                <AppText variant="caption" size="md">
                  {`${calculateSessionVolume(session.exercises ?? []).toLocaleString()} kg`}
                </AppText>

                <AppText variant="caption" size="lg" style={{ marginLeft: 8 }}>
                  ›
                </AppText>
              </Card>
            ))
          )}
        </ScreenSection>
      </Screen>

      <BottomSheet
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        closeLabel="Close menu"
      >
        <MenuGroup>
          <MenuItem
            title="Edit plan"
            subtitle="Change name, exercises, sets and reps"
            onPress={handleEdit}
          />

          <MenuItem
            title="Delete plan"
            subtitle="Past sessions are kept"
            danger
            last
            onPress={handleDelete}
          />
        </MenuGroup>
      </BottomSheet>

      <ExerciseSheet
        visible={exerciseSheetVisible}
        exercise={selectedExercise}
        lastSessionWeightKg={lastSessionWeightKg}
        lastSessionReps={lastSessionReps}
        onClose={handleExerciseSheetClose}
      />
    </>
  );
}
