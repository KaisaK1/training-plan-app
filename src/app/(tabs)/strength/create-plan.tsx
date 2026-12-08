import {
  AppText,
  Button,
  ScreenSection,
  Screen,
  PlanExerciseCard,
  ScreenHeader,
  BackButton,
  FormField,
  TextField,
  ExercisePicker,
} from "@/components";
import { ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  useAsyncAction,
  useRemovePlan,
  useSheet,
  useStrengthPlanForm,
} from "@/hooks";
import { StrengthPlanService } from "@/client";
import { pluralize } from "@/utils";

export default function CreatePlanScreen() {
  const router = useRouter();
  const { externalId } = useLocalSearchParams<{ externalId?: string }>();
  const isEditing = !!externalId;

  const form = useStrengthPlanForm(externalId);
  const picker = useSheet();
  const removePlan = useRemovePlan(() => router.back());

  const save = useAsyncAction(
    async () => {
      if (isEditing)
        await StrengthPlanService.updateStrengthPlan(
          externalId!,
          form.toRequest(),
        );
      else await StrengthPlanService.createStrengthPlan(form.toRequest());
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
      {form.loading ? (
        <ActivityIndicator />
      ) : (
        <>
          <FormField label="Plan name">
            <TextField
              value={form.name}
              onChangeText={form.setName}
              placeholder="e.g. Push day"
              maxLength={100}
            />
          </FormField>

          <ScreenSection
            title="Exercises"
            gap={10}
            action={
              <AppText variant="caption">
                {pluralize(form.exercises.length, "exercise")}
              </AppText>
            }
          >
            {form.exercises.map((ex) => (
              <PlanExerciseCard
                key={ex.exerciseExternalId}
                exercise={ex}
                onChange={(patch) =>
                  form.updateExercise(ex.exerciseExternalId, patch)
                }
                onRemove={() => form.removeExercise(ex.exerciseExternalId)}
              />
            ))}
            <Button
              title="+ Add exercise"
              variant="dashed"
              fullWidth
              onPress={() => picker.open()}
            />
          </ScreenSection>

          <ScreenSection gap={10}>
            <Button
              title={isEditing ? "Save changes" : "Save plan"}
              fullWidth
              loading={save.loading}
              disabled={!form.canSave}
              onPress={save.run}
            />
            {isEditing && (
              <Button
                title="Remove plan"
                variant="outline"
                fullWidth
                onPress={() =>
                  removePlan({ externalId: externalId!, name: form.name })
                }
              />
            )}
          </ScreenSection>
        </>
      )}

      <ExercisePicker
        visible={picker.visible}
        excludeIds={form.exercises.map((e) => e.exerciseExternalId)}
        onClose={picker.close}
        onPick={form.addExercise}
      />
    </Screen>
  );
}
