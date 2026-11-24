import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    LayoutChangeEvent,
} from 'react-native';
import { styles } from '@/components/ProgressChart/ProgressChart.styles';
import { Colors } from '@/constants';
import {HistoricProgressResponse} from "@/client";
import {formatTotalTime} from "@/utils";

interface ProgressChartProps {
    weeks: HistoricProgressResponse[];
    selectedWeek: string;
}

export default function ProgressChart({weeks, selectedWeek}: Readonly<ProgressChartProps>) {
    const [selected, setSelected] = useState<number | null>(null);
    const [plotWidth, setPlotWidth] = useState(0);
    const getSeconds = (week: HistoricProgressResponse) => week.totalTrainingSeconds ?? 0;

    const maxSeconds = Math.max(3600, ...weeks.map(getSeconds),);
    const maxHours = Math.ceil(maxSeconds / 3600);
    const axisMax = maxHours * 3600;


    const onPlotLayout = (e: LayoutChangeEvent) => {
        setPlotWidth(e.nativeEvent.layout.width);
    };

    let tooltipLeft = 0;
    if (selected !== null && plotWidth > 0 && weeks.length > 0) {
        const tooltipWidth = 104;
        const gap = 4;
        const slotW = (plotWidth - gap * (weeks.length - 1)) / weeks.length;
        const centerX = selected * (slotW + gap) + slotW / 2;

        tooltipLeft = Math.min(
            Math.max(centerX - tooltipWidth / 2, 0),
            Math.max(plotWidth - tooltipWidth, 0),
        );
    }

    const selectedTooltipWeek = selected !== null ? weeks[selected] : null;

    return (
        <View>
            <View style={styles.tooltipLane}>
                <View style={{ width: plotWidth }}>
                    {selectedTooltipWeek && (
                        <View
                            style={[
                                styles.tooltip,
                                { left: tooltipLeft },
                            ]}
                        >
                            <Text style={styles.tooltipWeek}>
                                Week of {selectedTooltipWeek.weekStart ?? 'Unknown'}
                            </Text>

                            <Text style={styles.tooltipValue}>
                                {formatTotalTime(getSeconds(selectedTooltipWeek))}
                            </Text>
                        </View>
                    )}
                </View>
            </View>

            <View style={styles.row}>
                <View
                    style={styles.plot}
                    onLayout={onPlotLayout}
                >
                    {weeks.map((week, i) => {
                        const isSelected = week.weekStart?.slice(0, 10) === selectedWeek;
                        const isTooltipSelected = selected === i;
                        const dimmed = selected !== null && !isTooltipSelected;
                        const seconds = getSeconds(week);

                        return (
                            <Pressable
                                key={`${week.weekStart ?? 'week'}-${i}`}
                                style={styles.barSlot}
                                onPress={() => setSelected(isTooltipSelected ? null : i)}
                                accessibilityRole="button"
                                accessibilityLabel={`Week of ${
                                    week.weekStart ?? 'Unknown'
                                }, ${formatTotalTime(seconds)}`}
                                accessibilityState={{
                                    selected: isSelected,
                                }}
                            >
                                <View
                                    style={[
                                        styles.bar,
                                        {
                                            height: Math.max(
                                                2,
                                                (seconds / axisMax) * 120,
                                            ),
                                            backgroundColor: isSelected
                                                ? Colors.ink
                                                : Colors.chart,
                                            opacity: dimmed ? 0.6 : 1,
                                        },
                                    ]}
                                />
                            </Pressable>
                        );
                    })}
                </View>

                <View style={styles.axis}>
                    <Text style={styles.axisText}>
                        {maxHours}h
                    </Text>

                    <Text style={styles.axisText}>
                        {Math.round(maxHours / 2)}h
                    </Text>

                    <Text style={styles.axisText}>0</Text>
                </View>
            </View>
        </View>
    );
}
