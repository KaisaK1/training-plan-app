import { ReactNode } from "react";
import { styles } from "./MetricCard.styles";
import { Card } from "../Card";
import { View } from "react-native";
import { AppText } from "../AppText";
import { Badge } from "../Badge";
import { Colors } from "@/constants";

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  subtitle?: string;
  chip?: { text: string; warn?: boolean };
  firstLabel: string;
  lastLabel: string;
  children: ReactNode;
}

export default function MetricCard({
  title,
  value,
  unit,
  subtitle,
  chip,
  firstLabel,
  lastLabel,
  children,
}: MetricCardProps) {
  return (
    <Card direction="column" padding="medium" style={{ alignItems: "stretch" }}>
      <View style={styles.metricHeader}>
        <View style={{ flex: 1 }}>
          <AppText variant="caption">{title}</AppText>

          <View style={styles.valueRow}>
            <AppText size="xxl" weight="bold">
              {value}
            </AppText>

            {unit ? <AppText variant="caption">{unit}</AppText> : null}
          </View>

          {subtitle ? (
            <AppText variant="caption" size="xs">
              {subtitle}
            </AppText>
          ) : null}
        </View>

        {chip ? (
          <Badge
            label={chip.text}
            color={chip.warn ? Colors.warning : Colors.chip}
            textColor={chip.warn ? Colors.warningText : Colors.ink}
          />
        ) : null}
      </View>

      {children}

      <View style={styles.axisLabels}>
        <AppText variant="caption" size="xs">
          {firstLabel}
        </AppText>

        <AppText variant="caption" size="xs">
          {lastLabel}
        </AppText>
      </View>
    </Card>
  );
}
