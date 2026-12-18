import { useState } from "react";
import { Text, View } from "react-native";
import { styles } from "./ProgressChart.styles";
import { BarChart } from "../Chart";
import { Colors } from "@/constants";
import { HistoricProgressResponse } from "@/client";
import { formatTotalTime } from "@/utils";

interface ProgressChartProps {
  weeks: HistoricProgressResponse[];
  selectedWeek: string;
}

export default function ProgressChart({
  weeks,
  selectedWeek,
}: Readonly<ProgressChartProps>) {
  const [selected, setSelected] = useState<number | null>(null);
  const getSeconds = (week: HistoricProgressResponse) =>
    week.totalTrainingSeconds ?? 0;

  const maxSeconds = Math.max(3600, ...weeks.map(getSeconds));
  const maxHours = Math.ceil(maxSeconds / 3600);
  const axisMax = maxHours * 3600;

  return (
    <View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <BarChart
            values={weeks.map(getSeconds)}
            height={120}
            maxScale={axisMax}
            selectedIndex={selected}
            tooltipWidth={104}
            gap={4}
            barRadius={4}
            onOutsidePress={() => setSelected(null)}
            onBarPress={(index) =>
              setSelected((current) => (current === index ? null : index))
            }
            getBarColor={(index) => {
              const isSelected =
                weeks[index].weekStart?.slice(0, 10) === selectedWeek;

              return isSelected ? Colors.ink : Colors.chart;
            }}
            renderTooltip={(index, seconds) => (
              <View style={styles.tooltip}>
                <Text style={styles.tooltipWeek}>
                  Week of {weeks[index].weekStart ?? "Unknown"}
                </Text>

                <Text style={styles.tooltipValue}>
                  {formatTotalTime(seconds)}
                </Text>
              </View>
            )}
          />
        </View>

        <View style={styles.axis}>
          <Text style={styles.axisText}>{maxHours}h</Text>

          <Text style={styles.axisText}>{Math.round(maxHours / 2)}h</Text>

          <Text style={styles.axisText}>0</Text>
        </View>
      </View>
    </View>
  );
}
