import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { AppText, Button, Card, Screen, ScreenSection } from "@/components";
import { GarminService } from "@/client";
import { Colors } from "@/constants";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const [isSyncing, setIsSyncing] = useState(false);
  const router = useRouter();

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

      <ScreenSection>
        <Card
          onPress={() =>
            router.push({
              pathname: "/(tabs)/profile/personal-records",
            })
          }
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <AppText variant="heading" weight="medium">
              Personal records
            </AppText>

            <AppText variant="heading" size="xl">
              ›
            </AppText>
          </View>
        </Card>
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
