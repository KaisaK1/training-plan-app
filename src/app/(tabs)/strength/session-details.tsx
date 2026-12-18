import { useEffect, useState } from "react";
import { View, Pressable, Alert } from "react-native";
import {
  AppText,
  BackButton,
  Button,
  Card,
  Screen,
  ScreenHeader,
  ScreenSection,
  StatisticsCard,
  TextField,
} from "@/components";
import { useFetch } from "@/hooks";
import {
  StrengthSessionResponse,
  StrengthSessionService,
  StrengthSessionSetResponse,
} from "@/client";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  calculateSessionDuration,
  calculateSessionVolume,
  formatClock,
  formatDayLabel,
  getSetComparison,
} from "@/utils";
import { Colors } from "@/constants";
import { ChevronDown, ChevronUp } from "lucide-react-native";

export default function SessionDetailsScreen() {
  const { externalId } = useLocalSearchParams<{ externalId: string }>();
  const [notes, setNotes] = useState("");
  const [expandedExercises, setExpandedExercises] = useState<Set<string>>(
    new Set(),
  );
  const router = useRouter();

  const { data: session, refetch } = useFetch<StrengthSessionResponse>(
    () => StrengthSessionService.getStrengthSessionWithDetails(externalId),
    { refetchOnFocus: true },
  );

  useEffect(() => {
    setNotes(session?.notes ?? "");
  }, [session?.notes]);

  const toggleExercise = (exerciseId: string) => {
    setExpandedExercises((previous) => {
      const next = new Set(previous);

      if (next.has(exerciseId)) {
        next.delete(exerciseId);
      } else {
        next.add(exerciseId);
      }

      return next;
    });
  };

  const handleSaveNotes = async () => {
    const currentNotes = session?.notes ?? "";

    if (notes === currentNotes) {
      return;
    }

    await StrengthSessionService.updateNotes(externalId, { notes });
    await refetch();
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete session?",
      "This will permanently delete this strength session and its exercises and sets. Any linked activity will be preserved but detached.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await StrengthSessionService.deleteSession(externalId);
              router.back();
            } catch (error) {
              Alert.alert(
                "Error",
                "Could not delete the session. Please try again.",
              );
            }
          },
        },
      ],
    );
  };

  if (!session) {
    return <AppText variant="caption">Could not load this session</AppText>;
  }

  const currentVolume = calculateSessionVolume(session.exercises ?? []);
  const previousVolume = calculateSessionVolume(
    session.previousExercises ?? [],
  );
  const volumePercentageChange =
    previousVolume > 0
      ? ((currentVolume - previousVolume) / previousVolume) * 100
      : 0;

  return (
    <>
      <Screen
        onRefresh={refetch}
        header={
          <ScreenHeader
            title={session.planName}
            left={<BackButton />}
            subtitle={
              `${formatDayLabel(new Date(session.startedAt))} · ${formatClock(session.startedAt)}` +
              (session.endedAt ? ` – ${formatClock(session.endedAt)}` : "")
            }
          />
        }
      >
        <ScreenSection>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <StatisticsCard
              label="Duration"
              value={calculateSessionDuration(
                session.startedAt,
                session.endedAt,
              )}
            />

            <StatisticsCard
              label="Volume"
              value={`${calculateSessionVolume(session.exercises ?? []).toLocaleString()} kg`}
              sub={
                volumePercentageChange !== null && volumePercentageChange !== 0
                  ? `${volumePercentageChange > 0 ? "+" : ""}${volumePercentageChange.toFixed(1)}% vs last time`
                  : undefined
              }
            />
          </View>
        </ScreenSection>

        <ScreenSection title="Exercises">
          {session.exercises
            ?.filter((exercise) => exercise.sets?.some((set) => set.completed))
            .sort((a, b) => a.position - b.position)
            .map((exercise) => {
              const isExpanded = expandedExercises.has(exercise.externalId);

              const bestSet = exercise.sets
                ?.filter((set) => set.completed)
                .reduce<StrengthSessionSetResponse | undefined>(
                  (best, current) =>
                    !best || current.weightKg > best.weightKg ? current : best,
                  undefined,
                );

              return (
                <Card key={exercise.externalId} direction="column">
                  <Pressable
                    onPress={() => toggleExercise(exercise.externalId)}
                    style={{
                      width: "100%",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      <AppText variant="title">
                        {exercise.exercise.name}
                      </AppText>

                      <AppText variant="caption">
                        {exercise.exercise.muscleGroup} ·{" "}
                        {exercise.sets?.filter((set) => set.completed).length ??
                          0}{" "}
                        sets
                      </AppText>
                    </View>

                    <AppText variant="caption" size="sm">
                      {bestSet
                        ? bestSet.weightKg > 0
                          ? `Best ${bestSet.weightKg} kg × ${bestSet.reps}`
                          : `Best ${bestSet.reps} reps`
                        : null}
                    </AppText>

                    {isExpanded ? (
                      <ChevronUp size={20} color={Colors.subtitle} />
                    ) : (
                      <ChevronDown size={20} color={Colors.subtitle} />
                    )}
                  </Pressable>

                  {isExpanded && (
                    <View
                      style={{
                        width: "100%",
                        marginTop: 10,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          paddingBottom: 10,
                        }}
                      >
                        <View style={{ width: "15%" }}>
                          <AppText variant="caption">SET</AppText>
                        </View>

                        <View style={{ width: "20%" }}>
                          <AppText variant="caption">KG</AppText>
                        </View>

                        <View style={{ width: "20%" }}>
                          <AppText variant="caption">REPS</AppText>
                        </View>

                        <View style={{ width: "45%", alignItems: "flex-end" }}>
                          <AppText variant="caption">VS LAST</AppText>
                        </View>
                      </View>

                      {exercise.sets
                        ?.filter((set) => set.completed)
                        .map((set, index) => {
                          const comparison = getSetComparison(set);

                          return (
                            <View
                              key={set.externalId}
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                paddingVertical: 13,
                                borderTopWidth: 1,
                                borderTopColor: Colors.border,
                              }}
                            >
                              <View style={{ width: "15%" }}>
                                <AppText>{index + 1}</AppText>
                              </View>

                              <View style={{ width: "20%" }}>
                                <AppText variant="title">
                                  {set.weightKg > 0 ? `${set.weightKg}` : "—"}
                                </AppText>
                              </View>

                              <View style={{ width: "20%" }}>
                                <AppText variant="title">{set.reps}</AppText>
                              </View>

                              <View
                                style={{
                                  width: "45%",
                                  alignItems: "flex-end",
                                }}
                              >
                                <AppText
                                  variant="title"
                                  color={comparison.color}
                                >
                                  {comparison.text}
                                </AppText>
                              </View>
                            </View>
                          );
                        })}
                    </View>
                  )}
                </Card>
              );
            })}
        </ScreenSection>

        <ScreenSection title="Notes">
          <TextField
            style={{ minHeight: 70, padding: 10 }}
            value={notes}
            onChangeText={setNotes}
            onBlur={handleSaveNotes}
            placeholder="How did it go? Add a note"
            placeholderTextColor={Colors.subtitle}
            multiline
            textAlignVertical="top"
            maxLength={500}
          />
        </ScreenSection>

        <Button
          title="Delete session"
          fullWidth
          variant="danger"
          onPress={handleDelete}
        />
      </Screen>
    </>
  );
}
