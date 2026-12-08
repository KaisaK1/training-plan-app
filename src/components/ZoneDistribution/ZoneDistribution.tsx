import { View } from "react-native";
import { AppText } from "../AppText";
import { formatDuration } from "@/utils";
import { styles } from "./ZoneDistribution.styles";

interface Zone {
  id: string;
  label: string;
  color: string;
}

interface ZoneDistributionProps {
  zones: Zone[];
  seconds?: number[] | null;
  variant?: "detailed" | "compact";
  emptyText?: string;
}

const NO_ZONE_ID = "Z0";

export default function ZoneDistribution({
  zones: rawZones,
  seconds,
  variant = "detailed",
  emptyText,
}: ZoneDistributionProps) {
  const order = [
    ...rawZones.flatMap((z, i) => (z.id === NO_ZONE_ID ? [i] : [])),
    ...rawZones.flatMap((z, i) => (z.id !== NO_ZONE_ID ? [i] : [])),
  ];

  const zones = order.map((i) => rawZones[i]);
  const values = order.map((i) => seconds?.[i] ?? 0);
  const total = values.reduce((sum, v) => sum + v, 0);

  if (total <= 0) {
    return emptyText ? <AppText variant="caption">{emptyText}</AppText> : null;
  }

  const detailed = variant === "detailed";
  const height = detailed ? 22 : 12;

  return (
    <View style={{ gap: detailed ? 14 : 8 }}>
      <View
        style={{
          flexDirection: "row",
          height,
          borderRadius: height / 2.4,
          overflow: "hidden",
          gap: 2,
        }}
      >
        {zones.map((z, i) => {
          const value = values[i] ?? 0;

          return value > 0 ? (
            <View
              key={z.id}
              style={{ flex: value, backgroundColor: z.color }}
            />
          ) : null;
        })}
      </View>

      {detailed ? (
        <View style={styles.rows}>
          {zones.map((zone, i) => (
            <View key={zone.id} style={styles.row}>
              <View style={[styles.swatch, { backgroundColor: zone.color }]} />
              <AppText size="sm" style={styles.label}>
                {zone.id} {zone.label}
              </AppText>
              <AppText size="sm" weight="bold">
                {formatDuration(values[i])}
              </AppText>
              <AppText
                size="sm"
                color="textSecondary"
                align="right"
                style={styles.pct}
              >
                {Math.round((values[i] / total) * 100)}%
              </AppText>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.compact}>
          {zones.map((zone, i) =>
            values[i] > 0 ? (
              <View key={zone.id} style={styles.compactItem}>
                <View
                  style={[styles.swatchSm, { backgroundColor: zone.color }]}
                />
                <AppText size="xs" color="subtitle">
                  {zone.id} {formatDuration(values[i])}
                </AppText>
              </View>
            ) : null,
          )}
        </View>
      )}
    </View>
  );
}
