import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "@/components/SetRowView/SetRowView.styles";
import { StrengthSessionSetResponse } from "@/client";

export type SetPatch = Partial<Pick<StrengthSessionSetResponse, "weightKg" | "reps" | "completed">>;

interface SetRowViewProps {
    row: StrengthSessionSetResponse;
    onChange: (patch: SetPatch) => void;
    onCommit: (patch?: SetPatch) => void;
    onRemove: () => void;
}

export default function SetRowView({row, onChange, onCommit, onRemove,}: SetRowViewProps) {
    const sanitizeWeight = (text: string): number => {
        const cleaned = text.replace(",", ".").replace(/[^0-9.]/g, "");
        const [int, ...rest] = cleaned.split(".");
        const sanitized = rest.length
            ? `${int}.${rest.join("")}`
            : int;

        return sanitized === "" ? 0 : Number(sanitized);
    };

    const sanitizeReps = (text: string): number => {
        const sanitized = text.replace(/[^0-9]/g, "");
        return sanitized === "" ? 0 : Number(sanitized);
    };

    const handleComplete = () => {
        const completed = !row.completed;

        onChange({ completed });
        onCommit({ completed });
    };

    return (
        <View style={styles.setRow}>
            <Text style={styles.setNumber}>
                {row.setNumber}
            </Text>

            <TextInput
                style={[styles.input, row.completed && styles.inputDone]}
                value={row.weightKg?.toString() ?? ""}
                onChangeText={(text) =>
                    onChange({ weightKg: sanitizeWeight(text) })
                }
                onEndEditing={() => onCommit()}
                keyboardType="decimal-pad"
                selectTextOnFocus
                accessibilityLabel={`Set ${row.setNumber} weight in kilograms`}
            />

            <TextInput
                style={[styles.input, row.completed && styles.inputDone]}
                value={row.reps?.toString() ?? ""}
                onChangeText={(text) =>
                    onChange({ reps: sanitizeReps(text) })
                }
                onEndEditing={() => onCommit()}
                keyboardType="number-pad"
                selectTextOnFocus
                accessibilityLabel={`Set ${row.setNumber} reps`}
            />

            <Pressable
                style={[styles.check, row.completed && styles.checkDone]}
                onPress={handleComplete}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: row.completed }}
                accessibilityLabel={`Set ${row.setNumber} done`}
            >
                {row.completed && (
                    <Text style={styles.checkMark}>✓</Text>
                )}
            </Pressable>

            <Pressable
                style={styles.removeSet}
                onPress={onRemove}
                accessibilityRole="button"
                accessibilityLabel={`Remove set ${row.setNumber}`}
            >
                <Text style={styles.removeSetText}>×</Text>
            </Pressable>
        </View>
    );
}
