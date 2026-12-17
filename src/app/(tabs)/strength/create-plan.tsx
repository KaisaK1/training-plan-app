import {
  Screen,
  ScreenHeader,
  BackButton,
  StrengthPlanFormData,
  CreateStrengthPlanForm,
} from "@/components";
import { ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAsyncAction, useFetch } from "@/hooks";
import { StrengthPlanResponse, StrengthPlanService } from "@/client";
import { createStrengthPlan, updateStrengthPlan } from "@/actions";

export default function CreatePlanScreen() {
  const router = useRouter();
  const { externalId } = useLocalSearchParams<{ externalId?: string }>();
  const isEditing = !!externalId;

  const { data: plan, loading } = useFetch<StrengthPlanResponse>(
    () => StrengthPlanService.getStrengthPlanByExternalId(externalId!),
    { enabled: !!externalId },
  );

  const save = useAsyncAction(
    async (data: StrengthPlanFormData) => {
      if (isEditing) {
        await updateStrengthPlan(externalId, data);
      } else {
        await createStrengthPlan(data);
      }

      router.back();
    },
    { errorTitle: "Could not save plan" },
  );

  return (
    <Screen
      header={
        <ScreenHeader
          title={isEditing ? "Edit plan" : "New plan"}
          left={<BackButton />}
        />
      }
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <CreateStrengthPlanForm
          editablePlan={plan ?? undefined}
          saving={save.loading}
          onSave={save.run}
        />
      )}
    </Screen>
  );
}
