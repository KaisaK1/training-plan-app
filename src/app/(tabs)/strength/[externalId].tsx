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
  const session = useStrengthSession(externalId);
  const picker = useSheet();

  const finish = useAsyncAction(
    async () => {
      await session.finish();
      router.replace({
        pathname: "/strength/session-details",
        params: { externalId },
      });
    },
    { errorTitle: "Could not finish workout" },
  );

  const onFinish = () =>
    session.remainingSets === 0
      ? finish.run()
      : confirmDestructive({
          title: "Finish workout?",
          message: `${pluralize(session.remainingSets, "set")} not marked done.`,
          confirmText: "Finish",
          cancelText: "Keep going",
          destructive: false,
          onConfirm: finish.run,
        });

  return (
    <Screen
      header={
        <ScreenHeader
          title={session.session?.planName ?? ""}
          left={<BackButton />}
          right={
            <Button
              title="Finish"
              loading={finish.loading}
              onPress={onFinish}
            />
          }
        />
      }
    >
      <ScreenSection gap={10}>
        {session.exercises
          .sort((a, b) => a.position - b.position)
          .map((exercise, i) => (
            <ExerciseCard
              key={exercise.externalId}
              exercise={exercise}
              defaultExpanded={i === session.activeIndex}
              onChangeSet={(setId, patch) =>
                session.updateSet(exercise.externalId, setId, patch)
              }
              onCommitSet={(setId, patch) =>
                session.commitSet(exercise.externalId, setId, patch)
              }
              onAddSet={() => session.addSet(exercise)}
              onRemoveSet={(setId) =>
                confirmDestructive({
                  title: "Remove set?",
                  message: "Are you sure you want to remove this set?",
                  onConfirm: () => session.removeSet(exercise, setId),
                })
              }
              onDeleteExercise={() =>
                confirmDestructive({
                  title: "Remove exercise?",
                  message:
                    "Are you sure you want to remove this exercise from your workout?",
                  onConfirm: () => session.removeExercise(exercise),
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
        excludeIds={session.exercises.map((e) => e.exercise.externalId)}
        onClose={picker.close}
        onPick={session.addExercise}
      />
    </Screen>
  );
}
