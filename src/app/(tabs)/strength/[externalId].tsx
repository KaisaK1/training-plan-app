import {
  Button,
  ExerciseCard,
  ScreenSection,
  Screen,
  ScreenHeader,
  BackButton,
  ExercisePicker,
} from "@/components";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAsyncAction, useSheet, useStrengthSession } from "@/hooks";
import { confirmDestructive, pluralize } from "@/utils";

export default function StrengthSessionScreen() {
  const router = useRouter();
  const { externalId } = useLocalSearchParams<{ externalId: string }>();
  const s = useStrengthSession(externalId);
  const picker = useSheet();

  const finish = useAsyncAction(
    async () => {
      await s.finish();
      router.replace("/strength");
    },
    { errorTitle: "Could not finish workout" },
  );

  const onFinish = () =>
    s.remainingSets === 0
      ? finish.run()
      : confirmDestructive({
          title: "Finish workout?",
          message: `${pluralize(s.remainingSets, "set")} not marked done.`,
          confirmText: "Finish",
          cancelText: "Keep going",
          destructive: false,
          onConfirm: finish.run,
        });

  return (
    <Screen
      header={
        <ScreenHeader
          title={s.session?.planName ?? ""}
          left={<BackButton />}
          right={
            <Button
              title="Finish"
              size="medium"
              loading={finish.loading}
              onPress={onFinish}
            />
          }
        />
      }
    >
      <ScreenSection gap={10}>
        {s.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.externalId}
            exercise={ex}
            defaultExpanded={i === s.activeIndex}
            onChangeSet={(setId, patch) =>
              s.updateSet(ex.externalId, setId, patch)
            }
            onCommitSet={(setId, patch) =>
              s.commitSet(ex.externalId, setId, patch)
            }
            onAddSet={() => s.addSet(ex)}
            onRemoveSet={(setId) =>
              confirmDestructive({
                title: "Remove set?",
                message: "Are you sure you want to remove this set?",
                onConfirm: () => s.removeSet(ex, setId),
              })
            }
            onDeleteExercise={() =>
              confirmDestructive({
                title: "Remove exercise?",
                message:
                  "Are you sure you want to remove this exercise from your workout?",
                onConfirm: () => s.removeExercise(ex),
              })
            }
          />
        ))}

        <Button
          title="+ Add exercise"
          variant="dashed"
          fullWidth
          onPress={() => picker.open()}
        />
      </ScreenSection>

      <ExercisePicker
        visible={picker.visible}
        excludeIds={s.exercises.map((e) => e.exerciseExternalId)}
        onClose={picker.close}
        onPick={s.addExercise}
      />
    </Screen>
  );
}
