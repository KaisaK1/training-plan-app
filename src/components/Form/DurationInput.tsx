import { Fragment } from "react";
import { TextInput, View } from "react-native";
import { AppText } from "../AppText";
import { Colors } from "@/constants";
import { DurationParts } from "@/utils";
import { styles } from "./Form.styles";

interface DurationInputProps {
  value: DurationParts;
  onChange: (value: DurationParts) => void;
}

const FIELDS = [
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
] as const;

export default function DurationInput({ value, onChange }: DurationInputProps) {
  return (
    <View style={styles.picker}>
      {FIELDS.map(([key, label], i) => (
        <Fragment key={key}>
          {i > 0 && <AppText style={styles.colon}>:</AppText>}
          <View style={styles.field}>
            <TextInput
              style={styles.durationInput}
              value={value[key]}
              onChangeText={(t) =>
                onChange({ ...value, [key]: t.replace(/\D/g, "").slice(0, 2) })
              }
              placeholder="00"
              placeholderTextColor={Colors.subtitle}
              keyboardType="number-pad"
              maxLength={2}
              accessibilityLabel={label}
            />
            <AppText variant="caption" size="xs">
              {label}
            </AppText>
          </View>
        </Fragment>
      ))}
    </View>
  );
}
