import { Pressable, Text, View } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { styles } from "@/components/RaceCard/RaceCard.styles";
import { RaceResponse } from "@/client";
import {
  formatDistance,
  formatGoalTime,
  formatRaceDate,
  getDaysUntil,
  mapActivityType,
  parseRaceDate,
} from "@/utils";

interface CalendarViewProps {
  races: RaceResponse[];
  onAddRace: () => void;
  onEditRace: (race: RaceResponse) => void;
  onCancelRace: (externalId: string) => void;
}

export default function RaceCard({
  races,
  onAddRace,
  onEditRace,
  onCancelRace,
}: CalendarViewProps) {
  const upcomingRaces = races
    .filter((race) => getDaysUntil(race.date) >= 0)
    .sort(
      (a, b) =>
        parseRaceDate(a.date).getTime() - parseRaceDate(b.date).getTime(),
    );

  const renderRightActions = (race: RaceResponse) => (
    <View style={styles.swipeActions}>
      <Pressable
        style={styles.editAction}
        onPress={() => onEditRace(race)}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${race.name}`}
      >
        <Text style={styles.actionText}>Edit</Text>
      </Pressable>

      <Pressable
        style={styles.cancelAction}
        onPress={() => onCancelRace(race.externalId)}
        accessibilityRole="button"
        accessibilityLabel={`Cancel ${race.name}`}
      >
        <Text style={styles.actionText}>Cancel</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.upcomingRacesSection}>
      <View style={styles.upcomingRacesHeader}>
        <Text style={styles.upcomingRacesTitle}>Upcoming races</Text>

        <Pressable
          style={styles.addRaceButton}
          onPress={onAddRace}
          accessibilityRole="button"
        >
          <Text style={styles.addRaceText}>+ Add race</Text>
        </Pressable>
      </View>

      {upcomingRaces.length === 0 ? (
        <View style={styles.emptyRaces}>
          <Text style={styles.emptyRacesText}>No upcoming races</Text>

          <Text style={styles.emptyRacesSubtext}>
            Add your next race to your training calendar.
          </Text>

          <Pressable style={styles.emptyAddRaceButton} onPress={onAddRace}>
            <Text style={styles.emptyAddRaceText}>Add your first race</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {upcomingRaces.map((race) => {
            const daysUntil = getDaysUntil(race.date);
            const distanceLabel = formatDistance(race.distance);
            const goalTimeLabel = formatGoalTime(race.goalTime);

            return (
              <Swipeable
                key={race.externalId}
                renderRightActions={() => renderRightActions(race)}
                rightThreshold={40}
                overshootRight={false}
              >
                <View style={styles.raceCard}>
                  <View style={styles.raceIcon}>
                    <Text style={styles.raceFlag}>⚑</Text>
                  </View>

                  <View style={styles.raceInfo}>
                    <View style={styles.raceTitleRow}>
                      <Text style={styles.raceName} numberOfLines={2}>
                        {race.name}
                      </Text>

                      <View
                        style={[
                          styles.priorityBadge,
                          race.priority === "A" && styles.priorityA,
                          race.priority === "B" && styles.priorityB,
                          race.priority === "C" && styles.priorityC,
                        ]}
                      >
                        <Text
                          style={[
                            styles.priorityBadgeText,
                            race.priority === "C" && styles.priorityCText,
                          ]}
                        >
                          {race.priority} race
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.raceDetails}>
                      {mapActivityType(race.type)}
                      {distanceLabel ? ` · ${distanceLabel}` : ""}
                      {" · "}
                      {formatRaceDate(race.date)}
                    </Text>

                    {goalTimeLabel ? (
                      <Text style={styles.raceGoal}>Goal {goalTimeLabel}</Text>
                    ) : null}
                  </View>

                  <View style={styles.raceCountdown}>
                    <Text style={styles.raceCountdownNumber}>{daysUntil}</Text>
                    <Text style={styles.raceCountdownLabel}>
                      {daysUntil === 1 ? "day" : "days"}
                    </Text>
                  </View>
                </View>
              </Swipeable>
            );
          })}
        </View>
      )}
    </View>
  );
}
