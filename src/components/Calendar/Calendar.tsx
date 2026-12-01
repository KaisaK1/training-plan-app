import React, {useMemo} from "react";
import {Pressable, ScrollView, Text, View} from "react-native";
import {Sports, Weekdays} from "@/constants";
import {styles} from "@/components/Calendar/Calendar.styles";
import {dateKey, formatDuration} from "@/utils";
import {ActivityResponse} from "@/client";
import { ActivitySheet } from "../ActivitySheet";

interface CalendarViewProps {
    month: Date;
    selectedKey: string;
    todayKey: string;
    groupedActivities: Record<string, ActivityResponse[]>;
    detail: ActivityResponse | null;
    detailVisible: boolean;
    onSelectDate: (date: Date) => void;
    onChangeMonth: (delta: number) => void;
    onOpenActivity: (activityId: string) => void;
    onCloseDetail: () => void;
}

export default function CalendarView({
                                 month,
                                 selectedKey,
                                 todayKey,
                                 groupedActivities,
                                 detail,
                                 detailVisible,
                                 onSelectDate,
                                 onChangeMonth,
                                 onOpenActivity,
                                 onCloseDetail}: CalendarViewProps) {
    function buildMonthGrid(month: Date): { date: Date; inMonth: boolean }[] {
        const first = new Date(month.getFullYear(), month.getMonth(), 1);
        const offset = (first.getDay() + 6) % 7;
        const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset);
        return Array.from({ length: 42 }, (_, i) => {
            const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
            return { date, inMonth: date.getMonth() === month.getMonth() };
        });
    }

    const formatTotal = (sec: number) => {
        const h = Math.floor(sec / 3600);
        const m = Math.round((sec % 3600) / 60);
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
    };

    const grid = buildMonthGrid(month);
    const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const selectedActivities = groupedActivities[selectedKey] ?? [];
    const selectedDate = useMemo(() => {
        const [y, m, d] = selectedKey.split('-').map(Number);
        return new Date(y, m - 1, d);
    }, [selectedKey]);

    const selectedTotal = selectedActivities.reduce(
        (s, a) => s + (a.movingTime ?? 0),
        0
    );

    return (
        <>
            <ScrollView
                style={styles.screen}
                contentContainerStyle={styles.content}
                contentInsetAdjustmentBehavior="automatic"
            >
                <View style={styles.monthRow}>
                    <Text style={styles.monthTitle} accessibilityRole="header">
                        {monthLabel}
                    </Text>
                    <View style={styles.monthNav}>
                        <Pressable
                            style={styles.navButton}
                            onPress={() => onChangeMonth(-1)}
                            accessibilityLabel="Previous month"
                        >
                            <Text style={styles.navText}>‹</Text>
                        </Pressable>
                        <Pressable
                            style={styles.navButton}
                            onPress={() => onChangeMonth(1)}
                            accessibilityLabel="Next month"
                        >
                            <Text style={styles.navText}>›</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={styles.weekRow}>
                    {Weekdays.map((w, i) => (
                        <Text key={i} style={styles.weekday}>
                            {w}
                        </Text>
                    ))}
                </View>

                <View style={styles.grid}>
                    {grid.map(({ date, inMonth }) => {
                        const key = dateKey(date);
                        const items = groupedActivities[key] ?? [];
                        const selected = key === selectedKey;
                        const today = key === todayKey;
                        return (
                            <Pressable
                                key={key}
                                style={styles.cell}
                                onPress={() => onSelectDate(date)}
                                accessibilityRole="button"
                                accessibilityLabel={`${date.toDateString()}, ${items.length} activities`}
                                accessibilityState={{ selected }}
                            >
                                <View
                                    style={[
                                        styles.dayCircle,
                                        selected && styles.dayCircleSelected,
                                        !selected && today && styles.dayCircleToday,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.dayText,
                                            !inMonth && styles.dayTextOut,
                                            selected && styles.dayTextSelected,
                                        ]}
                                    >
                                        {date.getDate()}
                                    </Text>
                                </View>
                                <View style={styles.dotsRow}>
                                    {items.slice(0, 3).map((a) => (
                                        <View
                                            key={a.garminActivityId}
                                            style={[
                                                styles.dot,
                                                { backgroundColor: Sports[a.activityType ?? "OTHER"].color },
                                                !inMonth && { opacity: 0.4 },
                                            ]}
                                        />
                                    ))}
                                </View>
                            </Pressable>
                        );
                    })}
                </View>

                <View style={styles.legend}>
                    {Array.from(
                        new Set(
                            Object.values(groupedActivities)
                                .flat()
                                .map((a) => a.activityType ?? "OTHER")
                        )
                    ).map((s) => (
                        <View key={s} style={styles.legendItem}>
                            <View
                                style={[
                                    styles.dot,
                                    { backgroundColor: Sports[s].color },
                                ]}
                            />
                            <Text style={styles.legendText}>{Sports[s].label}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.dayHeader}>
                    <Text style={styles.dayTitle}>
                        {selectedDate.toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </Text>
                    {selectedTotal > 0 && <Text style={styles.dayTotal}>{formatTotal(selectedTotal)} total</Text>}
                </View>

                {selectedActivities.length === 0 ? (
                    <Text style={styles.emptyText}>No activities on this day</Text>
                ) : (
                    <View style={{ gap: 8 }}>
                        {selectedActivities.map((a) => (
                            <Pressable
                                key={a.garminActivityId}
                                style={styles.activityCard}
                                onPress={() => onOpenActivity(a.garminActivityId)}
                                accessibilityRole="button"
                                accessibilityLabel={`${a.name}, ${formatDuration(a.movingTime)}. Open details`}
                            >
                                <View style={[styles.activityBar, { backgroundColor: Sports[a.activityType ?? "OTHER"].color }]} />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.activityTitle}>{a.name}</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.activityDuration}>{formatDuration(a.movingTime)}</Text>
                                    {a.avgHeartRate != null && <Text style={styles.activityHr}>{a.avgHeartRate} bpm</Text>}
                                </View>
                            </Pressable>
                        ))}
                    </View>
                )}
            </ScrollView>

            <ActivitySheet
                visible={detailVisible}
                activity={detail}
                onClose={onCloseDetail}
            />
        </>
    );
}