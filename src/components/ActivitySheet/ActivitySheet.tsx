import { ActivityIndicator, View } from "react-native";
import { styles } from "./ActivitySheet.styles";
import {
  formatClock,
  formatDayLabel,
  getActivityStats,
  getExerciseSummary,
  getSport,
} from "@/utils";
import { ActivityResponse } from "@/client";
import { HrZones, PwrZones } from "@/constants";
import StatGrid from "./StatGrid";
import { BottomSheet, SheetHeader } from "../BottomSheet";
import { Badge } from "../Badge";
import { ScreenSection } from "../Screen";
import { ZoneDistribution } from "../ZoneDistribution";
import { AppText } from "../AppText";

interface ActivitySheetProps {
  visible: boolean;
  activity: ActivityResponse | null;
  onClose: () => void;
}

export default function ActivitySheet({
  visible,
  activity,
  onClose,
}: ActivitySheetProps) {
  const sport = getSport(activity?.activityType);
  const hasTime = (s?: number[] | null) => !!s?.some((v) => v > 0);

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      {!activity ? (
        <ActivityIndicator style={{ height: 200 }} />
      ) : (
        <>
          <SheetHeader
            eyebrow={<Badge label={sport.label} color={sport.color} />}
            title={activity.name}
            subtitle={
              `${formatDayLabel(new Date(activity.startTime))} · ${formatClock(activity.startTime)}` +
              (activity.endTime ? ` – ${formatClock(activity.endTime)}` : "")
            }
            onClose={onClose}
          />

          <StatGrid stats={getActivityStats(activity)} />

          {hasTime(activity.secondsInHrZone) && (
            <ScreenSection title="Time in HR zones" gap={8}>
              <ZoneDistribution
                variant="compact"
                zones={HrZones}
                seconds={activity.secondsInHrZone}
              />
            </ScreenSection>
          )}
          {hasTime(activity.secondsInPwrZone) && (
            <ScreenSection title="Time in power zones" gap={8}>
              <ZoneDistribution
                variant="compact"
                zones={PwrZones}
                seconds={activity.secondsInPwrZone}
              />
            </ScreenSection>
          )}

          {!!activity.exercises?.length && (
            <ScreenSection title="Exercises" gap={0}>
              {activity.exercises.map((e, i) => (
                <View key={`${e.exerciseName}-${i}`} style={styles.exerciseRow}>
                  <AppText size="sm">{e.exerciseName}</AppText>
                  <AppText size="sm" color="subtitle">
                    {getExerciseSummary(e)}
                  </AppText>
                </View>
              ))}
            </ScreenSection>
          )}
        </>
      )}
    </BottomSheet>
  );
}
