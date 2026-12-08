import { View } from "react-native";
import { RaceResponse } from "@/client";
import { AppText } from "../AppText";
import { ScreenSection } from "../Screen";
import { Colors, RacePriorityColors } from "@/constants";
import {
  formatDayLabel,
  formatDistance,
  formatGoalTime,
  getDaysUntil,
  getSport,
  parseRaceDate,
} from "@/utils";
import { styles } from "./RaceList.styles";
import { SwipeableCard } from "../Card";
import { Button } from "../Button";
import { EmptyState } from "../EmptyState";
import { Badge } from "../Badge";

interface RaceListProps {
  races: RaceResponse[];
  onAdd: () => void;
  onEdit: (race: RaceResponse) => void;
  onDelete: (race: RaceResponse) => void;
}

export default function RaceList({
  races,
  onAdd,
  onEdit,
  onDelete,
}: RaceListProps) {
  const upcoming = races
    .filter((r) => getDaysUntil(r.date) >= 0)
    .sort(
      (a, b) =>
        parseRaceDate(a.date).getTime() - parseRaceDate(b.date).getTime(),
    );

  return (
    <ScreenSection
      title="Upcoming races"
      gap={10}
      action={<Button title="+ Add race" size="small" onPress={onAdd} />}
    >
      {upcoming.length === 0 ? (
        <EmptyState
          title="No upcoming races"
          message="Add your next race to your training calendar."
          actionLabel="Add your first race"
          onAction={onAdd}
        />
      ) : (
        upcoming.map((race) => {
          const days = getDaysUntil(race.date);
          const goal = formatGoalTime(race.goalTime);
          const details = [
            getSport(race.type).label,
            formatDistance(race.distance),
            formatDayLabel(parseRaceDate(race.date)),
          ]
            .filter(Boolean)
            .join(" · ");

          return (
            <SwipeableCard
              key={race.externalId}
              actions={[
                { title: "Edit", onPress: () => onEdit(race) },
                {
                  title: "Delete",
                  variant: "danger",
                  onPress: () => onDelete(race),
                },
              ]}
            >
              <View style={styles.icon}>
                <AppText size="xl" color={Colors.race}>
                  ⚑
                </AppText>
              </View>

              <View style={styles.info}>
                <View style={styles.titleRow}>
                  <AppText
                    variant="title"
                    numberOfLines={2}
                    style={styles.name}
                  >
                    {race.name}
                  </AppText>
                  <Badge
                    label={`${race.priority} race`}
                    {...RacePriorityColors[race.priority]}
                  />
                </View>
                <AppText variant="caption">{details}</AppText>
                {goal ? <AppText variant="caption">Goal {goal}</AppText> : null}
              </View>

              <View style={styles.countdown}>
                <AppText variant="heading" weight="bold">
                  {days}
                </AppText>
                <AppText variant="caption" size="xs">
                  {days === 1 ? "day" : "days"}
                </AppText>
              </View>
            </SwipeableCard>
          );
        })
      )}
    </ScreenSection>
  );
}
