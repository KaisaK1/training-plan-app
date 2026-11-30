import {
    View,
    Text,
    ScrollView,
    Pressable,
    StyleSheet, Alert,
} from 'react-native';
import {ExerciseCard} from "@/components";
import {useFetch} from "@/hooks";
import { StrengthService, StrengthSessionExerciseResponse, StrengthSessionResponse } from "@/client";
import {Colors} from "@/constants";
import {useLocalSearchParams, useRouter} from "expo-router";
import {Ionicons} from "@expo/vector-icons";
import {useEffect, useState} from "react";
import {SetPatch} from "@/components/SetRowView/SetRowView";

export default function StrengthSessionScreen() {
    const router = useRouter();
    const { externalId } = useLocalSearchParams<{ externalId: string; }>();
    const {data: fetchedSession} = useFetch<StrengthSessionResponse>(() => StrengthService.getStrengthSession(externalId));
    const [session, setSession] = useState<StrengthSessionResponse | null>(null);

    useEffect(() => {
        if (fetchedSession) {
            setSession(fetchedSession);
        }
    }, [fetchedSession]);

    const activeIndex = Math.max(0,
        session?.exercises?.findIndex((e) =>
            e.sets?.some((s) => !s.completed)
        ) ?? 0
    );

    const updateExercise = (
        exerciseId: string,
        fn: (e: StrengthSessionExerciseResponse) => StrengthSessionExerciseResponse
    ) => {
        setSession((prev) => {
            if (!prev) return prev;

            return {
                ...prev,
                exercises: (prev.exercises ?? []).map((e) =>
                    e.externalId === exerciseId ? fn(e) : e
                ),
            };
        });
    };

    const onChangeSet = (exerciseId: string, setId: string, patch: SetPatch) => {
        updateExercise(exerciseId, (exercise) => ({
            ...exercise,
            sets: (exercise.sets ?? []).map((set) =>
                set.externalId === setId
                    ? { ...set, ...patch }
                    : set
            ),
        }));
    };

    const onCommitSet = async (
        exerciseId: string,
        setId: string,
        patch?: SetPatch
    ) => {
        const exercise = session?.exercises?.find(
            (e) => e.externalId === exerciseId
        );

        const set = exercise?.sets?.find(
            (s) => s.externalId === setId
        );

        if (!set) return;

        const payload = {
            weightKg: set.weightKg,
            reps: set.reps,
            completed: set.completed,
            ...patch,
        };

        await StrengthService.updateSet(setId, payload);
    };

    const onAddSet = async (sessionExerciseId: string, exerciseId: string) => {
        const next = await StrengthService.addSet(externalId, exerciseId);
        updateExercise(sessionExerciseId, (exercise) => {
            const sets = exercise.sets ?? [];

            return {
                ...exercise,
                sets: [...sets, next],
            };
        });
    };

    const onRemoveSet = (exerciseId: string, setId: string) => {
        const exercise = session?.exercises?.find(
            (e) => e.externalId === exerciseId
        );

        if (!exercise) return;

        if ((exercise.sets ?? []).length <= 1) {
            Alert.alert(
                "Cannot remove set",
                "An exercise must have at least one set."
            );
            return;
        }

        Alert.alert(
            "Remove set?",
            "Are you sure you want to remove this set?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Remove",
                    style: "destructive",
                    onPress: async () => {
                        await StrengthService.removeSet(setId);
                        updateExercise(exerciseId, (e) => ({
                            ...e,
                            sets: (e.sets ?? [])
                                .filter((s) => s.externalId !== setId)
                                .map((s, index) => ({
                                    ...s,
                                    setNumber: index + 1,
                                })),
                        }));
                    },
                },
            ]
        );
    };


    const onAddExercise = () => {
        //TODO
    }

    const onFinish = () => {
        const remaining = (session?.exercises ?? []).reduce(
            (total, exercise) =>
                total +
                (exercise.sets ?? []).filter(
                    (set) => !set.completed
                ).length,
            0
        );

        const finish = async () => {
            await StrengthService.finishStrengthSession(externalId);
            router.replace("/strength");
        };

        if (remaining > 0) {
            Alert.alert(
                "Finish workout?",
                `${remaining} sets are not marked done.`,
                [
                    { text: "Keep going", style: "cancel" },
                    { text: "Finish", onPress: finish },
                ]
            );
        } else {
            finish();
        }
    };


    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
        >
            <View style={styles.topRow}>
                <Pressable
                    onPress={() => router.back()}
                    style={styles.backButton}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                >
                    <Ionicons name="arrow-back" size={28} color={Colors.text} />
                </Pressable>

                <Text style={styles.sessionTitle} accessibilityRole="header">
                    {session?.planName}
                </Text>

                <Pressable
                    style={styles.finish}
                    onPress={onFinish}
                    accessibilityRole="button"
                >
                    <Text style={styles.finishText}>
                        Finish
                    </Text>
                </Pressable>
            </View>

            {session?.exercises?.map((ex, i) => (
                <ExerciseCard
                    key={ex.externalId}
                    exercise={ex}
                    defaultExpanded={i === activeIndex}
                    onChangeSet={(setId, patch) => onChangeSet(ex.externalId, setId, patch)}
                    onCommitSet={(setId, patch) => onCommitSet(ex.externalId, setId, patch)}
                    onAddSet={() => onAddSet(ex.externalId, ex.exerciseExternalId)}
                    onRemoveSet={(setId) => onRemoveSet(ex.externalId, setId)}
                />
            ))}

            <Pressable
                style={styles.addExercise}
                onPress={onAddExercise}
                accessibilityRole="button"
            >
                <Text style={styles.addExerciseText}>
                    + Add exercise
                </Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    sessionTitle: {
        flex: 1,
        fontSize: 26,
        fontWeight: '700',
        letterSpacing: -0.5,
        color: Colors.ink,
    },

    screen: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 28,
        paddingBottom: 40,
        gap: 10,
    },

    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },

    finish: {
        minHeight: 44,
        paddingHorizontal: 18,
        borderRadius: 12,
        backgroundColor: Colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },

    finishText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.background,
    },

    addExercise: {
        minHeight: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },

    addExerciseText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.ink,
    },
});
