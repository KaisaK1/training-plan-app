import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { StrengthPlanResponse, StrengthService} from "@/client";
import {useFetch} from "@/hooks";
import {Colors} from "@/constants";
import {useRouter} from "expo-router";

export default function StrengthScreen() {
    const router = useRouter();

    const {data: plans} = useFetch<StrengthPlanResponse[]>(() => StrengthService.getStrengthPlans());

    const handleStartSession = async (plan: StrengthPlanResponse) => {
        try {
            const session = await StrengthService.startStrengthSession(plan.externalId);

            router.push({
                pathname: "/(tabs)/strength/[externalId]",
                params: {
                    externalId: session.externalId,
                },
            });

        } catch (error) {
            console.error("Failed to start strength session:", error);
        }
    };

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
        >
            <Text style={styles.title} accessibilityRole="header">
                Workout plans
            </Text>

            <View style={styles.planList}>
                {plans?.map((p) => {
                    return (
                        <View key={p.externalId} style={styles.plan}>
                            <View style={{ flex: 1 }}>
                                <View style={styles.planNameRow}>
                                    <Text style={styles.planName}>{p.name}</Text>
                                </View>
                                <Text style={styles.planMeta}>
                                    {p.exercisesCount} exercises
                                </Text>
                            </View>
                            <Pressable
                                style={styles.startButton}
                                onPress={() => handleStartSession(p)}
                                accessibilityRole="button"
                                accessibilityLabel={`Start ${p.name}`}
                            >
                                <Text style={styles.startButtonText}>Start</Text>
                            </Pressable>
                        </View>
                    );
                })}
            </View>

            <Pressable
                style={styles.createButton}
                onPress={() => {}}
                accessibilityRole="button"
            >
                <Text style={styles.createButtonText}>Create new plan</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: Colors.background },
    content: { paddingHorizontal: 20, paddingTop: 38, paddingBottom: 32, gap: 10 },
    title: { fontSize: 26, fontWeight: '700', letterSpacing: -0.5, color: Colors.ink, paddingBottom: 20 },

    planList: { gap: 10 },
    plan: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 14,
        padding: 14,
    },
    planNameRow: { flexDirection: 'row', alignItems: 'center' },
    planName: { fontSize: 16, fontWeight: '700', color: Colors.ink },
    planMeta: { marginTop: 2, fontSize: 13, color: Colors.subtitle },

    startButton: {
        minHeight: 44,
        minWidth: 76,
        borderRadius: 12,
        backgroundColor: Colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 18,
    },
    startButtonText: { fontSize: 15, fontWeight: '600', color: Colors.background },

    createButton: {
        marginTop: 2,
        minHeight: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.borderDark,
        alignItems: 'center',
        justifyContent: 'center',
    },
    createButtonText: { fontSize: 15, color: Colors.ink },
});