import { Pressable, View } from "react-native";
import { styles } from "./ExerciseCard.styles";
import { StrengthSessionSetResponse } from "@/client";
import { IconButton } from "../Button";
import { Colors } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import { NumberField } from "../Form";
import { AppText } from "../AppText";

export type SetPatch = Partial<
  Pick<StrengthSessionSetResponse, "weightKg" | "reps" | "completed">
>;

const COL = { number: 25, check: 44, remove: 36, gap: 8 } as const;

export function SetTableHeader() {
  return (
    <View style={styles.row}>
      <AppText variant="caption" size="xs" style={{ width: COL.number }}>
        SET
      </AppText>
      <AppText variant="caption" size="xs" align="center" style={styles.flex}>
        KG
      </AppText>
      <AppText variant="caption" size="xs" align="center" style={styles.flex}>
        REPS
      </AppText>
      <View style={{ width: COL.check + COL.remove + COL.gap }} />
    </View>
  );
}

interface SetRowViewProps {
  row: StrengthSessionSetResponse;
  canRemove: boolean;
  onChange: (patch: SetPatch) => void;
  onCommit: (patch?: SetPatch) => void;
  onRemove: () => void;
}

export default function SetRowView({
  row,
  canRemove,
  onChange,
  onCommit,
  onRemove,
}: SetRowViewProps) {
  const inputStyle = [styles.input, row.completed && styles.inputDone];

  const toggleComplete = () => {
    const completed = !row.completed;
    onChange({ completed });
    onCommit({ completed });
  };

  return (
    <View style={styles.row}>
      <AppText variant="caption" style={{ width: COL.number }}>
        {row.setNumber}
      </AppText>

      <NumberField
        decimal
        selectTextOnFocus
        style={inputStyle}
        value={row.weightKg}
        onChange={(v) => onChange({ weightKg: v ?? 0 })}
        onEndEditing={() => onCommit()}
        accessibilityLabel={`Set ${row.setNumber} weight in kilograms`}
      />
      <NumberField
        selectTextOnFocus
        style={inputStyle}
        value={row.reps}
        onChange={(v) => onChange({ reps: v ?? 0 })}
        onEndEditing={() => onCommit()}
        accessibilityLabel={`Set ${row.setNumber} reps`}
      />

      <Pressable
        style={[styles.check, row.completed && styles.checkDone]}
        onPress={toggleComplete}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: row.completed }}
        accessibilityLabel={`Set ${row.setNumber} done`}
      >
        {row.completed && (
          <Ionicons name="checkmark" size={22} color={Colors.white} />
        )}
      </Pressable>

      {canRemove ? (
        <IconButton
          icon="close"
          size="small"
          color={Colors.error}
          accessibilityLabel={`Remove set ${row.setNumber}`}
          onPress={onRemove}
        />
      ) : (
        <View style={{ width: COL.remove }} />
      )}
    </View>
  );
}
