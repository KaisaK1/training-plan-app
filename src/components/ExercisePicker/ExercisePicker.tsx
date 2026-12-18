import { ActivityIndicator, FlatList, Modal, View } from "react-native";
import { useState } from "react";
import { ExerciseRequest, ExerciseResponse, ExerciseService } from "@/client";
import { useAsyncAction, useFetch } from "@/hooks";
import { parseMuscleGroups } from "@/utils";
import { MUSCLES } from "@/constants";
import { SheetHeader } from "../BottomSheet";
import { TextField } from "../Form";
import ExerciseCreateForm from "./ExerciseCreateForm";
import ChipGroup from "./ChipGroup";
import { AppText } from "../AppText";
import { Button } from "../Button";
import { Card } from "../Card";
import { styles } from "./ExercisePicker.styles";

interface ExercisePickerProps {
  visible: boolean;
  excludeIds?: string[];
  onClose: () => void;
  onPick: (exercise: ExerciseResponse) => Promise<unknown> | void;
}

export default function ExercisePicker({
  visible,
  excludeIds = [],
  onClose,
  onPick,
}: ExercisePickerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [creating, setCreating] = useState(false);

  const { data: library, loading } = useFetch<ExerciseResponse[]>(() =>
    ExerciseService.getExercises(),
  );

  const pick = useAsyncAction(
    async (exercise: ExerciseResponse) => {
      await onPick(exercise);
      onClose();
    },
    { errorTitle: "Could not add exercise" },
  );

  const create = useAsyncAction(
    async (values: ExerciseRequest) => {
      const created = await ExerciseService.createExercise(values);
      await onPick({
        externalId: created.externalId,
        name: created.name,
        muscleGroup: created.muscleGroup ?? "",
      });
      onClose();
    },
    { errorTitle: "Could not create exercise" },
  );

  const query = search.trim().toLowerCase();
  const categoryGroups = Object.entries(MUSCLES)
    .filter(([, m]) => m.category === category)
    .map(([name]) => name.toLowerCase());

  const exercises = (library ?? []).filter(
    (e) =>
      !excludeIds.includes(e.externalId) &&
      e.name.toLowerCase().includes(query) &&
      (category === "All" ||
        parseMuscleGroups(e.muscleGroup).some((g) =>
          categoryGroups.includes(g.toLowerCase()),
        )),
  );

  const categories = [
    ...new Set(Object.values(MUSCLES).map((m) => m.category)),
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.screen}>
        <SheetHeader
          title={creating ? "Create exercise" : "Add exercise"}
          onClose={onClose}
        />

        {creating ? (
          <ExerciseCreateForm
            loading={create.loading}
            onSubmit={create.run}
            onCancel={() => setCreating(false)}
          />
        ) : (
          <>
            <TextField
              value={search}
              onChangeText={setSearch}
              placeholder="Search exercises"
            />

            <ChipGroup
              scrollable
              options={["All", ...categories]}
              selected={[category]}
              onToggle={setCategory}
            />

            <FlatList
              style={{ flex: 1 }}
              data={exercises}
              keyExtractor={(e) => e.externalId}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                loading ? (
                  <ActivityIndicator />
                ) : (
                  <AppText variant="caption" align="center">
                    No exercises found.
                  </AppText>
                )
              }
              renderItem={({ item }) => (
                <Card padding="small" onPress={() => pick.run(item)}>
                  <View style={{ flex: 1 }}>
                    <AppText variant="title">{item.name}</AppText>
                    <AppText variant="caption" size="xs">
                      {item.muscleGroup}
                    </AppText>
                  </View>
                  <AppText weight="semibold">+ Add</AppText>
                </Card>
              )}
            />

            <Button
              title="Create custom exercise"
              variant="outline"
              fullWidth
              onPress={() => setCreating(true)}
            />
          </>
        )}
      </View>
    </Modal>
  );
}
