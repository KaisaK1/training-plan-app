import React, { useMemo } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Colors, Sports, Weekdays } from "@/constants";
import { styles } from "@/components/Calendar/Calendar.styles";
import { dateKey, formatDuration, parseRaceDate } from "@/utils";
import { ActivityResponse, RaceResponse } from "@/client";
import { ActivitySheet } from "../ActivitySheet";
import RaceCard from "@/components/RaceCard/RaceCard";

interface CalendarProps {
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
  races: RaceResponse[];
  onAddRace: () => void;
  onEditRace: (race: RaceResponse) => void;
  onCancelRace: (externalId: string) => void;
}

export default function Calendar({
  month,
  selectedKey,
  todayKey,
  groupedActivities,
  detail,
  detailVisible,
  onSelectDate,
  onChangeMonth,
  onOpenActivity,
  onCloseDetail,
  races,
  onAddRace,
  onEditRace,
  onCancelRace,
}: CalendarProps) {
  function buildMonthGrid(month: Date): { date: Date; inMonth: boolean }[] {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset);
    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + i,
      );
      return { date, inMonth: date.getMonth() === month.getMonth() };
    });
  }

  const formatTotal = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.round((sec % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const grid = buildMonthGrid(month);
  const monthLabel = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const selectedActivities = groupedActivities[selectedKey] ?? [];
  const selectedDate = useMemo(() => {
    const [y, m, d] = selectedKey.split("-").map(Number);
    return new Date(y, m - 1, d);
  }, [selectedKey]);

  const selectedTotal = selectedActivities.reduce(
    (sum, activity) => sum + (activity.movingTime ?? 0),
    0,
  );

  const hasRacesInMonth = races.some((race) => {
    const raceDate = parseRaceDate(race.date);

    return (
      raceDate.getFullYear() === month.getFullYear() &&
      raceDate.getMonth() === month.getMonth()
    );
  });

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
          {Weekdays.map((weekday, index) => (
            <Text key={index} style={styles.weekday}>
              {weekday}
            </Text>
          ))}
        </View>

        <View style={styles.grid}>
          {grid.map(({ date, inMonth }) => {
            const key = dateKey(date);
            const items = groupedActivities[key] ?? [];
            const selected = key === selectedKey;
            const today = key === todayKey;

            const hasRace = races.some(
              (race) => dateKey(parseRaceDate(race.date)) === key,
            );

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
                  {items.slice(0, 3).map((activity) => (
                    <View
                      key={activity.garminActivityId}
                      style={[
                        styles.dot,
                        {
                          backgroundColor:
                            Sports[activity.activityType ?? "OTHER"].color,
                        },
                        !inMonth && { opacity: 0.4 },
                      ]}
                    />
                  ))}

                  {hasRace && (
                    <View
                      style={[styles.dot, { backgroundColor: Colors.race }]}
                    />
                  )}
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
                .map((activity) => activity.activityType ?? "OTHER"),
            ),
          ).map((sport) => (
            <View key={sport} style={styles.legendItem}>
              <View
                style={[styles.dot, { backgroundColor: Sports[sport].color }]}
              />
              <Text style={styles.legendText}>{Sports[sport].label}</Text>
            </View>
          ))}

          {hasRacesInMonth && (
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: Colors.race }]} />
              <Text style={styles.legendText}>Race</Text>
            </View>
          )}
        </View>

        <View style={styles.dayHeader}>
          <Text style={styles.dayTitle}>
            {selectedDate.toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </Text>
          {selectedTotal > 0 && (
            <Text style={styles.dayTotal}>
              {formatTotal(selectedTotal)} total
            </Text>
          )}
        </View>

        {selectedActivities.length === 0 ? (
          <Text style={styles.emptyText}>No activities on this day</Text>
        ) : (
          <View style={{ gap: 8 }}>
            {selectedActivities.map((activity) => (
              <Pressable
                key={activity.garminActivityId}
                style={styles.activityCard}
                onPress={() => onOpenActivity(activity.garminActivityId)}
                accessibilityRole="button"
                accessibilityLabel={`${activity.name}, ${formatDuration(activity.movingTime)}. Open details`}
              >
                <View
                  style={[
                    styles.activityBar,
                    {
                      backgroundColor:
                        Sports[activity.activityType ?? "OTHER"].color,
                    },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.activityTitle}>{activity.name}</Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.activityDuration}>
                    {formatDuration(activity.movingTime)}
                  </Text>

                  {activity.avgHeartRate != null && (
                    <Text style={styles.activityHr}>
                      {activity.avgHeartRate} bpm
                    </Text>
                  )}
                </View>
              </Pressable>
            ))}
          </View>
        )}

        <RaceCard
          races={races}
          onAddRace={onAddRace}
          onEditRace={onEditRace}
          onCancelRace={onCancelRace}
        />
      </ScrollView>

      <ActivitySheet
        visible={detailVisible}
        activity={detail}
        onClose={onCloseDetail}
      />
    </>
  );
}
