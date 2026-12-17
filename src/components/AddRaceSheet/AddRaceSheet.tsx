import { useEffect } from "react";
import { Controller, useFormState } from "react-hook-form";
import { RaceResponse } from "@/client";
import { SheetHeader, BottomSheet } from "../BottomSheet";
import { Button } from "../Button";
import {
  DateField,
  DurationInput,
  FormField,
  NumberField,
  OptionGroup,
  Select,
  TextField,
  ToggleRow,
} from "../Form";
import { useForm } from "@/hooks";
import { getSport, startOfToday } from "@/utils";
import { getRaceSchema, RaceFormData } from "./raceSchema";

interface AddRaceSheetProps {
  visible: boolean;
  saving?: boolean;
  editableRace?: RaceResponse;
  onClose: () => void;
  onSave: (data: RaceFormData) => Promise<void>;
}

const SPORT_OPTIONS = Object.values(RaceResponse.type).map((type) => ({
  value: type,
  label: getSport(type).label,
}));

const PRIORITY_OPTIONS = [
  { value: RaceResponse.priority.A, label: "A", hint: "Peak for it" },
  { value: RaceResponse.priority.B, label: "B", hint: "Train through" },
  { value: RaceResponse.priority.C, label: "C", hint: "Just for fun" },
];

export default function AddRaceSheet({
  visible,
  saving,
  editableRace,
  onClose,
  onSave,
}: AddRaceSheetProps) {
  const defaultValues = {
    name: editableRace?.name ?? "",
    date: editableRace
      ? new Date(`${editableRace.date}T00:00:00`)
      : startOfToday(),
    sport: editableRace?.type ?? RaceResponse.type.RUNNING,
    distance:
      editableRace?.distance != null ? editableRace.distance / 1000 : undefined,
    priority: editableRace?.priority,
    goalTime:
      editableRace?.goalTime != null
        ? {
            hours: String(Math.floor(editableRace?.goalTime / 3600)),
            minutes: String(Math.floor((editableRace?.goalTime % 3600) / 60)),
            seconds: String(editableRace?.goalTime % 60),
          }
        : undefined,
    adaptPlan: editableRace?.adaptTrainingPlan ?? false,
  };

  const { control, handleSubmit, reset } = useForm({
    schema: getRaceSchema(),
    defaultValues,
    onSubmit: onSave,
  });

  const { errors, isSubmitting } = useFormState({ control });

  useEffect(() => {
    if (visible) reset(defaultValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, editableRace, reset]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      maxHeight="92%"
      gap={18}
      keyboardAvoiding
    >
      <SheetHeader
        title={editableRace ? "Edit race" : "Add race"}
        onClose={onClose}
      />

      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <FormField label="Race name" error={errors.name?.message}>
            <TextField
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="e.g. Winter 10K"
              maxLength={80}
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="date"
        render={({ field }) => (
          <DateField
            label="Race date"
            value={field.value}
            onChange={field.onChange}
            minimumDate={startOfToday()}
            error={errors.date?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="sport"
        render={({ field }) => (
          <Select
            label="Sport"
            value={field.value}
            options={SPORT_OPTIONS}
            onChange={field.onChange}
            disabled={!!editableRace}
          />
        )}
      />

      <Controller
        control={control}
        name="distance"
        render={({ field }) => (
          <FormField
            label="Distance"
            error={errors.distance?.message}
            helper="Enter the race distance in kilometres"
          >
            <NumberField
              decimal
              suffix="km"
              value={field.value}
              onChange={field.onChange}
              placeholder="e.g. 10"
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="priority"
        render={({ field }) => (
          <FormField label="Race priority" error={errors.priority?.message}>
            <OptionGroup
              options={PRIORITY_OPTIONS}
              value={field.value}
              onChange={field.onChange}
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="goalTime"
        render={({ field }) => (
          <FormField
            label="Goal time (optional)"
            error={errors.goalTime?.message}
            helper="Example: 00 hours, 48 minutes, 00 seconds"
          >
            <DurationInput
              value={field.value ?? { hours: "", minutes: "", seconds: "" }}
              onChange={field.onChange}
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="adaptPlan"
        render={({ field }) => (
          <ToggleRow
            title="Adapt my AI plan to this race"
            subtitle="Adds build, taper and recovery weeks around it"
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />

      <Button
        title={editableRace ? "Save changes" : "Save race"}
        fullWidth
        loading={saving || isSubmitting}
        disabled={saving || isSubmitting}
        onPress={handleSubmit}
      />
    </BottomSheet>
  );
}
