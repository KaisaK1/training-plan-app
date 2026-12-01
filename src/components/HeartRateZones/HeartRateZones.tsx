import { View, Text } from 'react-native';
import { formatDuration } from '@/utils';
import { styles } from './HeartRateZones.styles';
import { HrZones } from "@/constants";

interface HeartRateZonesProps {
    zoneSeconds: number[];
}

export default function HeartRateZones({zoneSeconds}: HeartRateZonesProps) {
    const displayZones = [HrZones[5], ...HrZones.slice(0, 5)];

    const totalZone = zoneSeconds.reduce((sum, seconds) => sum + seconds, 0);

    return (
        <View>
            <Text style={styles.sectionTitle}>
                Time in heart rate zones
            </Text>

            <View
                style={styles.zoneBar}
                accessible
                accessibilityLabel={displayZones.map(
                    (zone, index) =>
                        `${zone.id} ${zone.label} ${formatDuration(
                            zoneSeconds[index] ?? 0
                        )}`
                ).join(', ')}
            >
                {totalZone > 0 &&
                    displayZones.map((zone, index) =>
                        (zoneSeconds[index] ?? 0) > 0 ? (
                            <View
                                key={zone.id}
                                style={{
                                    flex: zoneSeconds[index],
                                    backgroundColor: zone.color,
                                }}
                            />
                        ) : null
                    )}
            </View>

            <View style={styles.legend}>
                {displayZones.map((zone, index) => {
                    const seconds = zoneSeconds[index] ?? 0;

                    const percentage = totalZone
                        ? Math.round((seconds / totalZone) * 100)
                        : 0;

                    return (
                        <View
                            key={zone.id}
                            style={styles.legendRow}
                        >
                            <View
                                style={[
                                    styles.swatch,
                                    { backgroundColor: zone.color },
                                ]}
                            />

                            <Text style={styles.legendLabel}>
                                {zone.id} {zone.label}
                            </Text>

                            <Text style={styles.legendTime}>
                                {formatDuration(seconds)}
                            </Text>

                            <Text style={styles.legendPct}>
                                {percentage}%
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}
