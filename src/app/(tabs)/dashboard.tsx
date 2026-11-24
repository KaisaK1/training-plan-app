import { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    RefreshControl,
} from 'react-native';
import {ProgressChart, Navigator, HeartRateZones, SportList} from '@/components';
import {Colors} from '@/constants';
import {formatDate, formatDuration, getMonday, prettifySport} from '@/utils';
import { SafeAreaView } from 'react-native-safe-area-context';
import {ActivitiesService, HistoricProgressResponse, WeeklySummaryResponse} from '@/client';
import {useFetch} from "@/hooks";

export default function DashboardScreen() {
    const [weekStart, setWeekStart] = useState(() => formatDate(getMonday(new Date())));
    const currentWeekStart = formatDate(getMonday(new Date()));

    const {data: historicProgress} = useFetch<HistoricProgressResponse[]>(() => ActivitiesService.getHistoricProgress());
    const {
        data: stats,
        loading,
        error,
        refetch,
    } = useFetch<WeeklySummaryResponse>(() => ActivitiesService.getActivitiesSummary(weekStart),
        {
            key: weekStart,
        });

    const changeWeek = (direction: -1 | 1) => {
        setWeekStart((previous) => {
            const date = new Date(`${previous}T12:00:00`);
            date.setDate(date.getDate() + direction * 7);
            const nextWeek = formatDate(date);

            if (nextWeek > currentWeekStart) {
                return previous;
            }

            return nextWeek;
        });
    };

    const zoneSeconds = [
        stats?.secondsInHrZone?.[5] ?? 0,
        ...stats?.secondsInHrZone?.slice(0, 5) ?? [],
    ];

    const sortedSports = Object.entries(stats?.secondsByType ?? {})
        .map(([type, seconds]) => ({
            sport: prettifySport(type),
            seconds,
        }))
        .sort((a, b) => b.seconds - a.seconds);

    const totalTraining = sortedSports.reduce((sum, s) => sum + s.seconds, 0);

    if (!stats) {
        return (
            <SafeAreaView style={[styles.safe, styles.center]}>
                <Text style={styles.errorText}>
                    {error?.message}
                </Text>

                <Navigator
                    weekStart={weekStart}
                    currentWeekStart={currentWeekStart}
                    onChangeWeek={changeWeek}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={refetch}
                    />
                }
            >
                <Navigator
                    weekStart={weekStart}
                    currentWeekStart={currentWeekStart}
                    onChangeWeek={changeWeek}
                />

                <Text style={styles.total} accessibilityRole="header">
                    {formatDuration(totalTraining)}
                </Text>

                <Text style={styles.subtle}>
                    Total training this week
                </Text>

                {error ? (
                    <Text
                        style={[styles.subtle, { color: Colors.error }]}
                    >
                        {error.message}
                    </Text>
                ) : null}

                <HeartRateZones zoneSeconds={zoneSeconds} />

                <SportList sports={sortedSports} />

                <View style={styles.sports}>
                    <Text style={styles.sectionTitle}>
                        Weekly hours · last 12 weeks
                    </Text>

                    <ProgressChart weeks={historicProgress ?? []} selectedWeek={weekStart} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    center: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    errorText: {
        fontSize: 14,
        color: Colors.error,
        marginBottom: 16,
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 28,
        paddingBottom: 32,
    },

    total: {
        marginTop: 14,
        fontSize: 34,
        fontWeight: '700',
        letterSpacing: -0.5,
        color: Colors.ink,
    },

    subtle: {
        marginTop: 6,
        fontSize: 14,
        color: Colors.textSecondary,
    },

    sectionTitle: {
        marginTop: 22,
        marginBottom: 8,
        fontSize: 15,
        fontWeight: '600',
        color: Colors.ink,
    },

    sports: {
        gap: 12,
    },
});
