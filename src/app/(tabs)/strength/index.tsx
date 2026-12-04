import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import {
  StrengthPlanResponse,
  StrengthPlanService,
  StrengthSessionService,
} from "@/client";
import { useFetch } from "@/hooks";
import { Colors } from "@/constants";
import { useRouter } from "expo-router";

export default function StrengthScreen() {
  const router = useRouter();

  const { data: plans, refetch } = useFetch<StrengthPlanResponse[]>(() =>
    StrengthPlanService.getStrengthPlans(),
  );

  const activePlans = plans?.filter((p) => p.active);

  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleStartSession = async (plan: StrengthPlanResponse) => {
    try {
      const session = await StrengthSessionService.startStrengthSession(
        plan.externalId,
      );

      router.push({
        pathname: "/(tabs)/strength/[externalId]",
        params: { externalId: session.externalId },
      });
    } catch (error) {
      console.error("Failed to start session:", error);
      Alert.alert("Error", "Could not start workout.");
    }
  };

  const handleEdit = (plan: StrengthPlanResponse) => {
    router.push({
      pathname: "/(tabs)/strength/create-plan",
      params: {
        externalId: plan.externalId,
      },
    });
  };

  const handleDeactivate = (plan: StrengthPlanResponse) => {
    Alert.alert(
      "Deactivate plan?",
      `Are you sure you want to deactivate "${plan.name}"? You can reactivate it later.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Deactivate",
          style: "destructive",
          onPress: async () => {
            try {
              setLoadingId(plan.externalId);

              await StrengthPlanService.deactivateStrengthPlan(plan.externalId);

              await refetch();
            } catch (error) {
              Alert.alert("Error", "Could not deactivate plan.");
            } finally {
              setLoadingId(null);
            }
          },
        },
      ],
    );
  };

  const renderRightActions = (plan: StrengthPlanResponse) => (
    <View style={styles.actions}>
      <Pressable
        style={styles.editAction}
        onPress={() => handleEdit(plan)}
        accessibilityRole="button"
      >
        <Text style={styles.actionText}>Edit</Text>
      </Pressable>

      <Pressable
        style={styles.deactivateAction}
        disabled={loadingId === plan.externalId}
        onPress={() => handleDeactivate(plan)}
        accessibilityRole="button"
      >
        <Text style={styles.actionText}>
          {loadingId === plan.externalId ? "..." : "Deactivate"}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Workout plans</Text>

      <View style={styles.planList}>
        {activePlans?.map((plan) => (
          <Swipeable
            key={plan.externalId}
            renderRightActions={() => renderRightActions(plan)}
            overshootRight={false}
            rightThreshold={40}
          >
            <View style={styles.plan}>
              <View style={{ flex: 1 }}>
                <Text style={styles.planName}>{plan.name}</Text>
                <Text style={styles.planMeta}>
                  {plan.exercises?.length} exercises
                </Text>
              </View>

              <Pressable
                style={styles.startButton}
                onPress={() => handleStartSession(plan)}
                accessibilityRole="button"
                accessibilityLabel={`Start ${plan.name}`}
              >
                <Text style={styles.startButtonText}>Start</Text>
              </Pressable>
            </View>
          </Swipeable>
        ))}
      </View>

      <Pressable
        style={styles.createButton}
        onPress={() => router.push("/(tabs)/strength/create-plan")}
        accessibilityRole="button"
      >
        <Text style={styles.createButtonText}>+ Create new plan</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 38,
    paddingBottom: 32,
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.ink,
    paddingBottom: 12,
  },
  planList: {
    gap: 10,
  },
  plan: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
  },
  planName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.ink,
  },
  planMeta: {
    marginTop: 3,
    fontSize: 13,
    color: Colors.subtitle,
  },
  startButton: {
    minHeight: 44,
    minWidth: 76,
    borderRadius: 12,
    backgroundColor: Colors.ink,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  startButtonText: {
    color: Colors.background,
    fontWeight: "600",
  },
  createButton: {
    marginTop: 4,
    minHeight: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.borderDark,
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    fontSize: 15,
    color: Colors.ink,
  },
  actions: {
    flexDirection: "row",
    marginLeft: 8,
    marginBottom: 0,
    gap: 6,
  },
  editAction: {
    width: 76,
    borderRadius: 12,
    backgroundColor: "#333333",
    alignItems: "center",
    justifyContent: "center",
  },
  deactivateAction: {
    width: 100,
    borderRadius: 12,
    backgroundColor: "#D92D20",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});
