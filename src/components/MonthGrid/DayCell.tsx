import { Pressable, View } from "react-native";
import { Colors } from "@/constants";
import { styles } from "./MonthGrid.styles";
import { AppText } from "../AppText";
import Dot from "./Dot";
import { getSport } from "@/utils";

interface DayCellProps {
  date: Date;
  inMonth: boolean;
  selected: boolean;
  today: boolean;
  sports: string[];
  activityCount: number;
  hasRace: boolean;
  onPress: () => void;
}

export default function DayCell({
  date,
  inMonth,
  selected,
  today,
  sports,
  activityCount,
  hasRace,
  onPress,
}: DayCellProps) {
  return (
    <Pressable
      style={styles.cell}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${date.toDateString()}, ${activityCount} activities`}
      accessibilityState={{ selected }}
    >
      <View
        style={[
          styles.day,
          selected && styles.daySelected,
          !selected && today && styles.dayToday,
        ]}
      >
        <AppText
          size="sm"
          weight={selected ? "bold" : "regular"}
          color={selected ? "background" : inMonth ? "ink" : "subtitle"}
          style={!inMonth && !selected ? { opacity: 0.55 } : undefined}
        >
          {date.getDate()}
        </AppText>
      </View>
      <View style={styles.dots}>
        {sports.map((type) => (
          <Dot key={type} color={getSport(type).color} dimmed={!inMonth} />
        ))}
        {hasRace && <Dot color={Colors.race} dimmed={!inMonth} />}
      </View>
    </Pressable>
  );
}
