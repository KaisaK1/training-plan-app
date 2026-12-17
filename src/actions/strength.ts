import { useAsyncAction } from "@/hooks";
import {
  StrengthPlanResponse,
  StrengthPlanService,
  StrengthSessionService,
} from "@/client";
import { useRouter } from "expo-router";
import { confirmDestructive, withErrorAlert } from "@/utils";
import { StrengthPlanFormData } from "@/components";

export const useStartSession = () => {
  const router = useRouter();
  return useAsyncAction(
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
};

export const removePlan = (
  plan: StrengthPlanResponse,
  refetch: () => Promise<void>,
  onSuccess?: () => void,
) =>
  confirmDestructive({
    title: "Remove plan",
    message: `"${plan.name}" will be removed from your workout plans.`,
    onConfirm: withErrorAlert(async () => {
      await StrengthPlanService.deactivateStrengthPlan(plan.externalId);

      await refetch();

      onSuccess?.();
    }, "Could not remove plan"),
  });

export function createStrengthPlan({
  name,
  exerciseRequests,
}: StrengthPlanFormData) {
  return StrengthPlanService.createStrengthPlan({
    name,
    exerciseRequests: exerciseRequests.map((exercise, index) => ({
      externalId: exercise.externalId,
      exerciseExternalId: exercise.exerciseExternalId,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      targetWeightKg: exercise.targetWeightKg,
      position: index,
    })),
  });
}

export function updateStrengthPlan(
  planExternalId: string,
  { name, exerciseRequests }: StrengthPlanFormData,
) {
  return StrengthPlanService.updateStrengthPlan(planExternalId, {
    name,
    exerciseRequests: exerciseRequests.map((exercise, index) => ({
      externalId: exercise.externalId,
      exerciseExternalId: exercise.exerciseExternalId,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      targetWeightKg: exercise.targetWeightKg,
      position: index,
    })),
  });
}
