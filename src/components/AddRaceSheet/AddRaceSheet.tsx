import { RaceCreateRequest, RaceResponse } from "@/client";
import {SheetHeader, BottomSheet} from "../BottomSheet";
import {Button} from "../Button";
import {
  DateField,
  DurationInput,
  FormField, NumberField,
  OptionGroup,
  Select,
  TextField,
  ToggleRow,
} from "../Form";
import { useRaceForm } from "@/hooks";
import {getSport, startOfToday} from "@/utils";

interface AddRaceSheetProps {
  visible: boolean;
  saving?: boolean;
  initial?: RaceResponse;
  onClose: () => void;
  onSave: (race: RaceCreateRequest) => void;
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
  initial,
  onClose,
  onSave,
}: AddRaceSheetProps) {
  const { values, set, errors, canSave, toRequest } = useRaceForm(
    initial,
    visible,
  );
  const isEditing = !!initial;

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      maxHeight="92%"
      gap={18}
      keyboardAvoiding
    >
      <SheetHeader
        title={isEditing ? "Edit race" : "Add race"}
        onClose={onClose}
      />

      <FormField label="Race name">
        <TextField
          value={values.name}
          onChangeText={(v) => set("name", v)}
          placeholder="e.g. Winter 10K"
          maxLength={80}
        />
      </FormField>

      <DateField
        label="Race date"
        value={values.date}
        onChange={(d) => set("date", d)}
        minimumDate={startOfToday()}
        error={errors.date}
      />

      <Select
        label="Sport"
        value={values.sport}
        options={SPORT_OPTIONS}
        onChange={(v) => set("sport", v)}
        disabled={isEditing}
      />

      <FormField
        label="Distance"
        error={errors.distance}
        helper="Enter the race distance in kilometres"
      >
        <NumberField
            decimal
            suffix="km"
            value={values.distance}
            onChange={(v) => set("distance", v)}
            placeholder="e.g. 10"
        />
      </FormField>

      <FormField label="Race priority">
        <OptionGroup
          options={PRIORITY_OPTIONS}
          value={values.priority}
          onChange={(v) => set("priority", v)}
        />
      </FormField>

      <FormField
        label="Goal time (optional)"
        error={errors.goalTime}
        helper="Example: 00 hours, 48 minutes, 00 seconds"
      >
        <DurationInput
          value={values.goalTime}
          onChange={(v) => set("goalTime", v)}
        />
      </FormField>

      <ToggleRow
        title="Adapt my AI plan to this race"
        subtitle="Adds build, taper and recovery weeks around it"
        value={values.adaptPlan}
        onValueChange={(v) => set("adaptPlan", v)}
      />

      <Button
        title={isEditing ? "Save changes" : "Save race"}
        fullWidth
        loading={saving}
        disabled={!canSave}
        onPress={() => onSave(toRequest())}
      />
    </BottomSheet>
  );
}
