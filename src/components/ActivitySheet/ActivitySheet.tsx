import { ActivityIndicator, View } from "react-native";
import { styles } from "./ActivitySheet.styles";
import {
  formatClock,
  formatDayLabel,
  formatGroup,
  getActivityStats,
  getSport,
  groupSets,
} from "@/utils";
import { ActivityResponse } from "@/client";
import { HrZones, PwrZones } from "@/constants";
import StatGrid from "./StatGrid";
import { BottomSheet, SheetHeader } from "../BottomSheet";
import { Badge } from "../Badge";
import { ScreenSection } from "../Screen";
import { ZoneDistribution } from "../ZoneDistribution";
import { AppText } from "../AppText";
import { Button } from "../Button";
import { useRouter } from "expo-router";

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
  const router = useRouter();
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
              {activity.exercises.map((exercise, i) => {
                const groups = groupSets(exercise.sets);
                return (
                  <View
                    key={`${exercise.exerciseName}-${i}`}
                    style={styles.exerciseRow}
                  >
                    <AppText
                      size="sm"
                      weight="medium"
                      style={styles.exerciseName}
                    >
                      {exercise.exerciseName}
                    </AppText>

                    <View style={styles.setsColumn}>
                      {groups.map((group, gi) => (
                        <AppText key={gi} size="sm" color="subtitle">
                          {formatGroup(group)}
                        </AppText>
                      ))}
                    </View>
                  </View>
                );
              })}
              <View style={{ marginTop: 20 }}>
                <Button
                    title="Open full session"
                    fullWidth
                    onPress={() => {
                      onClose();
                      router.push({
                        pathname: "/(tabs)/strength/session-details",
                        params: {
                          externalId: activity.strengthSessionExternalId,
                        },
                      });
                    }}
                />
              </View>
            </ScreenSection>
          )}
        </>
      )}
    </BottomSheet>
  );
}
