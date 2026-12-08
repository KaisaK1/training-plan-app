// hooks/useRemovePlan.ts: the one place that confirms and deactivates a plan
import { confirmDestructive, withErrorAlert } from "@/utils/alert";
import { StrengthPlanService } from "@/client";

export function useRemovePlan(onRemoved?: () => void) {
  return (plan: { externalId: string; name: string }) =>
    confirmDestructive({
      title: "Remove plan",
      message: `"${plan.name}" will be removed from your workout plans.`,
      onConfirm: withErrorAlert(async () => {
        await StrengthPlanService.deactivateStrengthPlan(plan.externalId);
        onRemoved?.();
      }, "Could not remove plan"),
    });
}
