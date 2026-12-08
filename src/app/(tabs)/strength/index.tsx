import { View } from "react-native";
import {
  StrengthPlanResponse,
  StrengthPlanService,
  StrengthSessionService,
} from "@/client";
import { useAsyncAction, useFetch } from "@/hooks";
import { useRouter } from "expo-router";
import {
  AppText,
  Screen,
  SwipeableCard,
  Button,
  ScreenSection,
  EmptyState,
} from "@/components";
import { pluralize, confirmDestructive, withErrorAlert } from "@/utils";

export default function StrengthScreen() {
  const router = useRouter();

  const { data: plans, refetch } = useFetch<StrengthPlanResponse[]>(
    () => StrengthPlanService.getStrengthPlans(),
    { refetchOnFocus: true },
  );
  const removePlan = (plan: StrengthPlanResponse) =>
    confirmDestructive({
      title: "Remove plan",
      message: `"${plan.name}" will be removed from your workout plans.`,
      onConfirm: withErrorAlert(async () => {
        await StrengthPlanService.deactivateStrengthPlan(plan.externalId);
        await refetch();
      }, "Could not remove plan"),
    });

  const startSession = useAsyncAction(
    async (plan: StrengthPlanResponse) => {
      const session = await StrengthSessionService.startStrengthSession(
        plan.externalId,
      );
      router.push({
        pathname: "/(tabs)/strength/[externalId]",
        params: { externalId: session.externalId },
      });
    },
    { errorTitle: "Could not start workout" },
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
                onPress: () => removePlan(plan),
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
              title="Start"
              disabled={startSession.loading}
              onPress={() => startSession.run(plan)}
            />
          </SwipeableCard>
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
