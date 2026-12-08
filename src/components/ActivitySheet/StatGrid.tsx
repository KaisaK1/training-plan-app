import { View } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./ActivitySheet.styles";

export interface Stat {
  label: string;
  value: string;
}

export default function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {stats.map((s) => (
        <View key={s.label} style={styles.tile}>
          <AppText variant="caption" size="xs">
            {s.label}
          </AppText>
          <AppText size="lg" weight="bold">
            {s.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}
