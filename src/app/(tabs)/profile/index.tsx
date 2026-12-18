import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import {
  AppText,
  Button,
  Card,
  NavigationCard,
  Screen,
  ScreenSection,
} from "@/components";
import { GarminService, WellnessResponse, WellnessService } from "@/client";
import { Colors } from "@/constants";
import { useFetch } from "@/hooks";
import { formatSleep, getDateRange, lastValue } from "@/utils";

export default function ProfileScreen() {
  const [isSyncing, setIsSyncing] = useState(false);
  const router = useRouter();
  const { startDate, endDate } = getDateRange(7);

  const { data: health, refetch: refetchHealth } = useFetch<WellnessResponse[]>(
    () => WellnessService.getWellnessData(startDate, endDate),
    {
      key: `${startDate}-${endDate}`,
      refetchOnFocus: true,
    },
  );

  const healthCaption = (() => {
    if (!health) return undefined;
    const rhr = lastValue(health.map((d) => d.restingHeartRate));
    const hrv = lastValue(health.map((d) => d.hrvOvernightAvg));
    const sleep = lastValue(health.map((d) => d.sleepSeconds));
    const parts = [
      rhr != null ? `RHR ${rhr} bpm` : null,
      hrv != null ? `HRV ${hrv} ms` : null,
      sleep != null ? `Sleep ${formatSleep(sleep)}` : null,
    ].filter((part): part is string => part != null);

    return parts.length ? parts.join(" · ") : undefined;
  })();

  const handleSync = async () => {
    if (isSyncing) return;

    try {
      setIsSyncing(true);
      await GarminService.syncGarminData();
      await refetchHealth();
      Alert.alert(
        "Sync successful",
        "Garmin Connect data has been synchronized.",
      );
    } catch (error) {
      console.error("Failed to sync with Garmin Connect:", error);
      Alert.alert(
        "Sync failed",
        "Could not sync with Garmin Connect. Please try again.",
      );
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <Screen onRefresh={refetchHealth}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <AppText size="xl" weight="bold" color="white">
            JD
          </AppText>
        </View>

        <View style={styles.profileInfo}>
          <AppText variant="title">John Doe</AppText>
          <AppText variant="caption">john@example.com</AppText>
        </View>
      </View>

      <ScreenSection>
        <Card direction="column">
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={styles.statusDot} />
            <AppText variant="heading">Garmin Connect</AppText>
          </View>
          <Button
            title="Sync now"
            loadingText="Syncing..."
            loading={isSyncing}
            onPress={handleSync}
            fullWidth
          />
        </Card>
      </ScreenSection>

      <ScreenSection title="Progress" gap={10}>
        <NavigationCard
          title="Personal records"
          onPress={() =>
            router.push({
              pathname: "/(tabs)/profile/personal-records",
            })
          }
        />

        <NavigationCard
          title="Health trends"
          caption={
            health
              ? (healthCaption ?? "No health data available")
              : undefined
          }
          onPress={() =>
            router.push({
              pathname: "/(tabs)/profile/health-trends",
            })
          }
        />
      </ScreenSection>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHeader: { flexDirection: "row", alignItems: "center", gap: 17 },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.dark,
    justifyContent: "center",
    alignItems: "center",
  },
  profileInfo: { flex: 1, gap: 3 },
  statusDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: Colors.badgeText,
  },
});
