import { View } from "react-native";
import { styles } from "./StatisticsCard.styles";
import { AppText } from "../AppText";

interface StatisticsCardProps {
  label: string;
  value: string;
  sub?: string;
}

export default function StatisticsCard({
  label,
  value,
  sub,
}: StatisticsCardProps) {
  return (
    <View style={styles.statCard}>
      <AppText variant="caption">{label}</AppText>
      <AppText variant="heading" numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </AppText>
      {sub ? <AppText variant="caption">{sub}</AppText> : null}
    </View>
  );
}
