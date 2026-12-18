import { Pressable, View } from "react-native";
import { StrengthPlanResponse, StrengthPlanService } from "@/client";
import { useFetch } from "@/hooks";
import { useRouter } from "expo-router";
import {
  AppText,
  Screen,
  SwipeableCard,
  Button,
  ScreenSection,
  EmptyState,
} from "@/components";
import { pluralize } from "@/utils";
import { removePlan, useStartSession } from "@/actions";

export default function StrengthScreen() {
  const router = useRouter();
  const startSession = useStartSession();

  const { data: plans, refetch } = useFetch<StrengthPlanResponse[]>(
    () => StrengthPlanService.getStrengthPlans(),
    { refetchOnFocus: true },
  );

  const activePlans = (plans ?? []).filter((plan) => plan.active);

  return (
    <Screen
      header={<AppText variant="display">Workout plans</AppText>}
      onRefresh={refetch}
    >
      <ScreenSection gap={10}>
        {activePlans.length === 0 && (
          <EmptyState
            title="No workout plans yet"
            message="Create a plan to start tracking your strength sessions."
          />
        )}

        {activePlans.map((plan) => (
          <Pressable
            key={plan.externalId}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/strength/plan-details",
                params: { externalId: plan.externalId },
              })
            }
          >
            <SwipeableCard
              key={plan.externalId}
              actions={[
                {
                  title: "Edit",
                  onPress: () =>
                    router.push({
                      pathname: "/(tabs)/strength/create-plan",
                      params: { externalId: plan.externalId },
                    }),
                },
                {
                  title: "Remove",
                  variant: "danger",
                  onPress: () => removePlan(plan, refetch),
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <AppText variant="heading">{plan.name}</AppText>
                <AppText variant="caption">
                  {pluralize(plan.exercises?.length ?? 0, "exercise")}
                </AppText>
              </View>
              <Button
                title={plan.activeSessionExternalId ? "Continue" : "Start"}
                onPress={() => startSession.run(plan)}
              />
            </SwipeableCard>
          </Pressable>
        ))}

        <Button
          title="+ Create new plan"
          variant="dashed"
          fullWidth
          onPress={() => router.push("/(tabs)/strength/create-plan")}
        />
      </ScreenSection>
    </Screen>
  );
}
