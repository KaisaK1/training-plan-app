import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { AppText, Button, Screen } from "@/components";
import { GarminService } from "@/client";
import { Colors } from "@/constants";

export default function ProfileScreen() {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    if (isSyncing) return;

    try {
      setIsSyncing(true);
      await GarminService.syncGarminData();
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
    <Screen>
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

      <View style={styles.garminCard}>
        <View style={styles.connectionHeader}>
          <View style={styles.statusDot} />
          <AppText size="lg" weight="bold" color="text">
            Garmin Connect
          </AppText>
        </View>

        <Button
          title="Sync now"
          loadingText="Syncing..."
          loading={isSyncing}
          onPress={handleSync}
          fullWidth
        />
      </View>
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
  garminCard: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 17,
    padding: 16,
    gap: 12,
  },
  connectionHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  statusDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: Colors.badgeText,
  },
});
