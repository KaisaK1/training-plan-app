import {Modal, Pressable, View, StyleSheet, ActivityIndicator, ScrollView, Text} from "react-native";
import {styles} from "@/components/ActivitySheet/ActivitySheet.styles";
import {formatDuration, pad} from "@/utils";
import {ActivityResponse, StrengthSessionExerciseResponse} from "@/client";
import {Sports, HrZones, PwrZones} from "@/constants";

interface ActivitySheetProps {
    visible: boolean;
    activity: ActivityResponse | null;
    onClose: () => void;
}

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.stat}>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={styles.statValue}>{value}</Text>
        </View>
    );
}

function ZoneBar({ seconds, height, zones }: {
    seconds?: number[];
    height: number;
    zones: { id: string; label: string; color: string }[];
}) {
    const total = seconds?.reduce((sum, v) => sum + v, 0) ?? 0;
    if (!seconds || total <= 0) return null;

    return (
        <View
            style={{flexDirection: 'row', height, borderRadius: height / 2.4, overflow: 'hidden', gap: 2,}}
        >
            {zones.map((z, i) => {
                const value = seconds[i] ?? 0;

                return value > 0 ? (
                    <View
                        key={z.id}
                        style={{
                            flex: value,
                            backgroundColor: z.color,
                        }}
                    />
                ) : null;
            })}
        </View>
    );
}

function ZoneLegend({ seconds, zones }: {
    seconds?: number[];
    zones: { id: string; label: string; color: string }[];
}) {
    if (!seconds || !seconds.some((s) => s > 0)) return null;

    return (
        <View style={styles.zoneLegend}>
            {zones.map((z, i) => {
                const value = seconds[i] ?? 0;

                return value > 0 ? (
                    <View key={z.id} style={styles.zoneLegendItem}>
                        <View
                            style={[
                                styles.zoneSwatch,
                                { backgroundColor: z.color },
                            ]}
                        />
                        <Text style={styles.zoneLegendText}>
                            {z.id} {formatDuration(value)}
                        </Text>
                    </View>
                ) : null;
            })}
        </View>
    );
}

export default function ActivitySheet({visible, activity, onClose}: ActivitySheetProps) {
    const formatClock = (iso: string) => {
        const d = new Date(iso);
        return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };

    const getExerciseSummary = (exercise: StrengthSessionExerciseResponse) => {
        const sets = exercise.sets ?? [];

        if (sets.length === 0) return '';

        const reps = sets.map(set => set.reps);
        const weights = sets.map(set => set.weightKg);

        const allSameReps = reps.every(rep => rep === reps[0]);
        const allSameWeight = weights.every(weight => weight === weights[0]);

        let summary = `${sets.length} × `;

        summary += allSameReps
            ? reps[0]
            : reps.join('/');

        if (allSameWeight && weights[0] != null && weights[0] > 0) {
            summary += ` · ${weights[0]} kg`;
        } else if (weights.some(weight => weight != null && weight > 0)) {
            summary += ` · ${weights.join('/')} kg`;
        }

        return summary;
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.modalRoot}>
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                    accessibilityLabel="Close details"
                />
                <View style={styles.sheet}>
                    <View style={styles.handle} />
                    {!activity ? (
                        <View style={styles.sheetLoading}>
                            <ActivityIndicator />
                        </View>
                    ) : (
                        <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 8 }}>
                            <View style={styles.sheetHeader}>
                                <View style={{ flex: 1 }}>
                                    <View style={[styles.sportPill, { backgroundColor: Sports[activity.activityType ?? "OTHER"].color }]}>
                                        <Text style={styles.sportPillText}>{Sports[activity.activityType ?? "OTHER"].label}</Text>
                                    </View>
                                    <Text style={styles.sheetTitle}>{activity.name}</Text>
                                    <Text style={styles.sheetSub}>
                                        {new Date(activity.startTime).toLocaleDateString('en-US', {
                                            weekday: 'short',
                                            month: 'short',
                                            day: 'numeric',
                                        })}{' '}
                                        · {formatClock(activity.startTime)} – {formatClock(activity.endTime ?? '')}
                                    </Text>
                                </View>
                                <Pressable
                                    style={styles.closeButton}
                                    onPress={onClose}
                                    accessibilityRole="button"
                                    accessibilityLabel="Close"
                                >
                                    <Text style={styles.closeText}>✕</Text>
                                </Pressable>
                            </View>

                            <View style={styles.statRow}>
                                <Stat label="Duration" value={formatDuration(activity.movingTime)} />
                                {activity.distance != null && activity.distance > 0 && (
                                    <Stat
                                        label="Distance"
                                        value={`${(activity.distance / 1000).toFixed(2)} km`}
                                    />
                                )}
                            </View>
                            <View style={styles.statRow}>
                                <Stat label="Avg HR" value={activity.avgHeartRate != null ? `${activity.avgHeartRate} bpm` : '–'} />
                                <Stat label="Max HR" value={activity.maxHeartRate != null ? `${activity.maxHeartRate} bpm` : '–'} />
                            </View>

                            {(activity.avgSpeed != null && activity.avgSpeed > 0 || activity.avgPower != null) && (
                                <View style={styles.statRow}>
                                    {activity.avgSpeed != null && (
                                        <Stat
                                            label="Avg Speed"
                                            value={`${(activity.avgSpeed * 3.6).toFixed(1)} km/h`}
                                        />
                                    )}
                                    {activity.avgPower != null && (
                                        <Stat
                                            label="Avg Power"
                                            value={`${activity.avgPower} W`}
                                        />
                                    )}
                                </View>
                            )}

                            <View style={{gap: 15}}>
                                {activity.secondsInHrZone?.some((s) => s > 0) && (
                                    <View>
                                        <Text style={styles.blockTitle}>Time in HR zones</Text>
                                        <View style={{ marginVertical: 8 }}>
                                            <ZoneBar
                                                seconds={activity.secondsInHrZone}
                                                height={12}
                                                zones={HrZones}
                                            />
                                        </View>

                                        <ZoneLegend seconds={activity.secondsInHrZone} zones={HrZones}/>
                                    </View>
                                )}

                                {activity.secondsInPwrZone?.some((s) => s > 0) && (
                                    <View>
                                        <Text style={styles.blockTitle}>Time in power zones</Text>

                                        <View style={{ marginVertical: 8 }}>
                                            <ZoneBar
                                                seconds={activity.secondsInPwrZone}
                                                height={12}
                                                zones={PwrZones}
                                            />
                                        </View>

                                        <ZoneLegend
                                            seconds={activity.secondsInPwrZone}
                                            zones={PwrZones}
                                        />
                                    </View>
                                )}
                            </View>

                            {activity.exercises && activity.exercises.length > 0 && (
                                <View>
                                    <Text style={styles.blockTitle}>Exercises</Text>
                                    {activity.exercises.map((e) => (
                                        <View key={e.exerciseName} style={styles.exerciseRow}>
                                            <Text style={styles.exerciseName}>{e.exerciseName}</Text>
                                            <Text style={styles.exerciseSummary}>{getExerciseSummary(e)}</Text>
                                        </View>
                                    ))}
                                </View>
                            )}
                        </ScrollView>
                    )}
                </View>
            </View>
        </Modal>
    );
}