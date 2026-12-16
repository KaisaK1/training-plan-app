import { useState } from "react";
import {
  ProgressChart,
  SportList,
  ScreenSection,
  Screen,
  AppText,
  ZoneDistribution,
  Navigator,
} from "@/components";
import {
  formatDate,
  formatDuration,
  formatWeekRange,
  getMonday,
} from "@/utils";
import {
  ActivityResponse,
  ActivityService,
  HistoricProgressResponse,
  WeeklySummaryResponse,
} from "@/client";
import { useFetch } from "@/hooks";
import { HrZones, Sports } from "@/constants";

export default function DashboardScreen() {
  const [weekStart, setWeekStart] = useState(() =>
    formatDate(getMonday(new Date())),
  );
  const currentWeekStart = formatDate(getMonday(new Date()));

  const { data: historicProgress, refetch: refetchProgress } = useFetch<
    HistoricProgressResponse[]
  >(() => ActivityService.getHistoricProgress());

  const { data: stats, refetch } = useFetch<WeeklySummaryResponse>(
    () => ActivityService.getActivitiesSummary(weekStart),
    {
      key: weekStart,
      refetchOnFocus: true,
    },
  );

  const refetchData = async () => {
    await Promise.allSettled([refetchProgress(), refetch()]);
  };

  const changeWeek = (direction: -1 | 1) => {
    setWeekStart((previous) => {
      const date = new Date(`${previous}T12:00:00`);
      date.setDate(date.getDate() + direction * 7);
      const nextWeek = formatDate(date);

      if (nextWeek > currentWeekStart) {
        return previous;
      }

      return nextWeek;
    });
  };

  const sports = Object.entries(stats?.typeSummary ?? {})
    .map(([type, summary]) => ({
      key: type,
      label: Sports[type as ActivityResponse.activityType]?.label ?? type,
      seconds: summary.seconds ?? 0,
      distance: summary.distance ?? 0,
      count: summary.count ?? 0,
    }))
    .sort((a, b) => b.seconds - a.seconds);

  const totalTraining = sports.reduce((sum, s) => sum + s.seconds, 0);

  return (
    <Screen
      onRefresh={refetchData}
      header={
        <Navigator
          label={formatWeekRange(weekStart)}
          canGoNext={weekStart < currentWeekStart}
          onPrev={() => changeWeek(-1)}
          onNext={() => changeWeek(1)}
          prevLabel="Previous week"
          nextLabel="Next week"
        />
      }
    >
      <ScreenSection gap={2}>
        <AppText variant="display">{formatDuration(totalTraining)}</AppText>
        <AppText variant="caption">Total training this week</AppText>
      </ScreenSection>

      <ScreenSection title="Time in heart rate zones">
        <ZoneDistribution
          zones={HrZones}
          seconds={stats?.secondsInHrZone}
          emptyText="No heart rate data this week"
        />
      </ScreenSection>

      <ScreenSection title="Time by sport">
        <SportList sports={sports} />
      </ScreenSection>

      <ScreenSection title="Weekly hours · last 12 weeks">
        <ProgressChart
          weeks={historicProgress ?? []}
          selectedWeek={weekStart}
        />
      </ScreenSection>
    </Screen>
  );
}
