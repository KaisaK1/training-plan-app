import { useState } from "react";
import { View } from "react-native";
import {
  AppText,
  BackButton,
  BarChart,
  EmptyState,
  LineChart,
  MetricCard,
  RangeSelector,
  Screen,
  ScreenHeader,
  ScreenSection,
  StatisticsCard,
} from "@/components";
import { useFetch } from "@/hooks";
import { Colors } from "@/constants";
import {
  average,
  formatDayLabel,
  formatSleep,
  getDateRange,
  HealthRange,
  lastValue,
  parseLocalDate,
} from "@/utils";
import { WellnessResponse, WellnessService } from "@/client";

const CHART_HEIGHT = 90;

export default function HealthTrendsScreen() {
  const [range, setRange] = useState<HealthRange>(30);
  const [selectedSleep, setSelectedSleep] = useState<number | null>(null);
  const { startDate, endDate } = getDateRange(range);

  const { data, refetch } = useFetch<WellnessResponse[]>(
    () => WellnessService.getWellnessData(startDate, endDate),
    {
      key: `${startDate}-${endDate}`,
      refetchOnFocus: true,
    },
  );

  const handleRangeChange = (nextRange: HealthRange) => {
    setRange(nextRange);
    setSelectedSleep(null);
  };

  const days: WellnessResponse[] = data
    ? [...data].sort((a, b) => a.date.localeCompare(b.date))
    : [];

  const rhr = days.map((d) => d.restingHeartRate ?? null);
  const hrv = days.map((d) => d.hrvOvernightAvg ?? null);
  const sleep = days.map((d) =>
    d.sleepSeconds != null ? d.sleepSeconds / 3600 : null,
  );
  const stress = days.map((d) => d.stressAvg ?? null);
  const steps = days.map((d) => d.steps ?? null);
  const rhrNow = lastValue(rhr);
  const rhrAvg = average(rhr);
  const rhrDelta =
    rhrNow != null && rhrAvg != null ? Math.round(rhrNow - rhrAvg) : null;
  const hrvNow = lastValue(hrv);
  const hrvAvg = average(hrv);
  const sleepSeconds = days.map((d) => d.sleepSeconds ?? null);
  const sleepAvg = average(sleepSeconds);
  const sleepLast = lastValue(sleepSeconds);
  const stressAvg = average(stress);
  const stepsAvg = average(steps);

  const latest = days.length > 0 ? days[days.length - 1] : undefined;

  const firstLabel =
    days.length > 0 ? formatDayLabel(parseLocalDate(days[0].date)) : "";

  const lastLabel = latest ? formatDayLabel(parseLocalDate(latest.date)) : "";

  const signed = (n: number) =>
    `${n > 0 ? "+" : n < 0 ? "−" : "±"}${Math.abs(n)}`;

  return (
    <Screen onRefresh={refetch}>
      <>
        <ScreenHeader title="Health trends" left={<BackButton />} />

        <RangeSelector
          value={range}
          onChange={handleRangeChange}
          ranges={[
            { value: 7, label: "7D" },
            { value: 30, label: "30D" },
            { value: 90, label: "90D" },
          ]}
        />

        {data && days.length > 0 ? (
          <ScreenSection gap={12}>
            <MetricCard
              title="Resting heart rate"
              value={rhrNow != null ? `${rhrNow}` : "–"}
              unit="bpm"
              subtitle={
                rhrAvg != null
                  ? `${range}-day average ${Math.round(rhrAvg)} bpm`
                  : undefined
              }
              chip={
                rhrDelta != null
                  ? {
                      text: `${signed(rhrDelta)} vs ${range}-day avg`,
                      warn: rhrDelta >= 2,
                    }
                  : undefined
              }
              firstLabel={firstLabel}
              lastLabel={lastLabel}
            >
              <LineChart
                values={rhr}
                color={Colors.error}
                height={CHART_HEIGHT}
                tooltipWidth={100}
                renderTooltip={(index, value) => (
                  <View
                    style={{
                      backgroundColor: Colors.ink,
                      borderRadius: 8,
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                    }}
                  >
                    <AppText size="xs" color="white">
                      {formatDayLabel(parseLocalDate(days[index].date))}
                    </AppText>

                    <AppText size="sm" weight="bold" color="white">
                      {value} bpm
                    </AppText>
                  </View>
                )}
              />
            </MetricCard>

            <MetricCard
              title="HRV (overnight)"
              value={hrvNow != null ? `${Number(hrvNow.toFixed(1))}` : "–"}
              unit="ms"
              subtitle={
                hrvAvg != null
                  ? `${range}-day average ${hrvAvg.toFixed()} ms`
                  : undefined
              }
              chip={latest?.hrvStatus ? { text: latest.hrvStatus } : undefined}
              firstLabel={firstLabel}
              lastLabel={lastLabel}
            >
              <LineChart
                values={hrv}
                color={Colors.badgeText}
                height={CHART_HEIGHT}
                tooltipWidth={100}
                renderTooltip={(index, value) => (
                  <View
                    style={{
                      backgroundColor: Colors.ink,
                      borderRadius: 8,
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                    }}
                  >
                    <AppText size="xs" color="white">
                      {formatDayLabel(parseLocalDate(days[index].date))}
                    </AppText>

                    <AppText size="sm" weight="bold" color="white">
                      {value.toFixed()} ms
                    </AppText>
                  </View>
                )}
              />
            </MetricCard>

            <MetricCard
              title="Sleep"
              value={sleepAvg != null ? formatSleep(sleepAvg) : "–"}
              unit="avg"
              subtitle="Sleep duration"
              chip={
                sleepLast != null
                  ? {
                      text: `Last night ${formatSleep(sleepLast)}`,
                    }
                  : undefined
              }
              firstLabel={firstLabel}
              lastLabel={lastLabel}
            >
              <BarChart
                values={sleep}
                height={CHART_HEIGHT}
                minScale={0}
                maxScale={9}
                selectedIndex={selectedSleep}
                tooltipWidth={80}
                onOutsidePress={() => setSelectedSleep(null)}
                onBarPress={(index) => {
                  setSelectedSleep((current) =>
                    current === index ? null : index,
                  );
                }}
                renderTooltip={(index, hours) => (
                  <View
                    style={{
                      backgroundColor: Colors.ink,
                      borderRadius: 8,
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                    }}
                  >
                    <AppText size="xs" color="white">
                      {formatDayLabel(parseLocalDate(days[index].date))}
                    </AppText>

                    <AppText size="sm" weight="bold" color="white">
                      {formatSleep(hours * 3600)}
                    </AppText>
                  </View>
                )}
                thresholds={{
                  medium: 6,
                  high: 7,
                }}
                colors={{
                  default: Colors.track,
                  medium: Colors.borderDark,
                  high: Colors.ink,
                }}
              />
            </MetricCard>

            <View style={{ flexDirection: "row", gap: 8 }}>
              <StatisticsCard
                label="Stress"
                value={stressAvg != null ? `${Math.round(stressAvg)}` : "–"}
                sub={`${range}-day avg`}
              />

              <StatisticsCard
                label="Steps"
                value={
                  stepsAvg != null ? Math.round(stepsAvg).toLocaleString() : "–"
                }
                sub={`${range}-day avg`}
              />
            </View>
          </ScreenSection>
        ) : (
          <EmptyState title="No health data available for this period." />
        )}
      </>
    </Screen>
  );
}
