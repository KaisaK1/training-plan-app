import { AppText } from "../AppText";
import { View } from "react-native";
import { styles } from "./SportList.styles";
import { formatDuration } from "@/utils";

interface Sport {
  key: string;
  label: string;
  seconds: number;
}

export default function SportList({ sports }: { sports: Sport[] }) {
  const max = Math.max(1, ...sports.map((s) => s.seconds));

  if (sports.length === 0) {
    return <AppText variant="caption">No activities yet this week</AppText>;
  }

  return (
    <View style={{ gap: 12 }}>
      {sports.map((sport) => (
        <View key={sport.key} style={{ gap: 5 }}>
          <View style={styles.header}>
            <AppText size="sm">{sport.label}</AppText>
            <AppText size="sm" weight="bold">
              {formatDuration(sport.seconds)}
            </AppText>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                {
                  width: `${Math.min(1, Math.max(0, sport.seconds / max)) * 100}%`,
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}
