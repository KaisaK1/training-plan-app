import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>John Doe</Text>

            <Text style={styles.email}>john@example.com</Text>
          </View>
        </View>

        <View style={styles.garminCard}>
          <View style={styles.connectionHeader}>
            <View style={styles.statusDot} />
            <Text style={styles.garminTitle}>Garmin Connect</Text>
          </View>

          <TouchableOpacity
            style={[styles.syncButton, isSyncing && styles.syncButtonDisabled]}
            onPress={handleSync}
            disabled={isSyncing}
            activeOpacity={0.8}
          >
            {isSyncing ? (
              <View style={styles.syncButtonContent}>
                <ActivityIndicator color={Colors.white} size="small" />

                <Text style={styles.syncButtonText}>Syncing...</Text>
              </View>
            ) : (
              <Text style={styles.syncButtonText}>Sync now</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },

  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.dark,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: Colors.white,
    fontSize: 25,
    fontWeight: "700",
  },

  profileInfo: {
    flex: 1,
    marginLeft: 17,
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.dark,
  },

  email: {
    fontSize: 16,
    color: Colors.subtitle,
    marginTop: 3,
  },

  garminCard: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 17,
    padding: 16,
  },

  connectionHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: Colors.badgeText,
    marginRight: 10,
  },

  garminTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
  },

  syncButton: {
    height: 53,
    backgroundColor: Colors.dark,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  syncButtonDisabled: {
    opacity: 0.7,
  },

  syncButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  syncButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
