import { View } from "react-native";
import { Colors, Weekdays } from "@/constants";
import { styles } from "./MonthGrid.styles";
import { getMonthGrid, getSport } from "@/utils";
import { ActivityResponse } from "@/client";
import { AppText } from "../AppText";
import DayCell from "./DayCell";
import Dot from "./Dot";

interface MonthGridProps {
  grid: ReturnType<typeof getMonthGrid>;
  selectedKey: string;
  todayKey: string;
  activitiesByDay: Record<string, ActivityResponse[]>;
  raceKeys: Set<string>;
  onSelectDate: (date: Date) => void;
}

export default function MonthGrid({
  grid,
  selectedKey,
  todayKey,
  activitiesByDay,
  raceKeys,
  onSelectDate,
}: MonthGridProps) {
  const sportTypes = (items: ActivityResponse[]) => [
    ...new Set(items.map((a) => a.activityType ?? "OTHER")),
  ];

  const legend = [
    ...sportTypes(Object.values(activitiesByDay).flat()).map((type) => ({
      key: type,
      label: getSport(type).label,
      color: getSport(type).color,
    })),
    ...(grid.some((c) => c.inMonth && raceKeys.has(c.key))
      ? [{ key: "race", label: "Race", color: Colors.race }]
      : []),
  ];

  return (
    <View style={{ gap: 8 }}>
      <View style={styles.weekRow}>
        {Weekdays.map((day, i) => (
          <AppText
            key={i}
            variant="caption"
            size="xs"
            align="center"
            style={styles.weekday}
          >
            {day}
          </AppText>
        ))}
      </View>

      <View style={styles.grid}>
        {grid.map(({ date, key, inMonth }) => (
          <DayCell
            key={key}
            date={date}
            inMonth={inMonth}
            selected={key === selectedKey}
            today={key === todayKey}
            sports={sportTypes(activitiesByDay[key] ?? []).slice(0, 3)}
            activityCount={activitiesByDay[key]?.length ?? 0}
            hasRace={raceKeys.has(key)}
            onPress={() => onSelectDate(date)}
          />
        ))}
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {legend.map((item) => (
          <View
            key={item.key}
            style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
          >
            <Dot color={item.color} />
            <AppText variant="caption" size="xs">
              {item.label}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}
