import { Pressable, View } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./Form.styles";

export interface Option<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface OptionGroupProps<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

export default function OptionGroup<T extends string>({
  options,
  value,
  onChange,
}: OptionGroupProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const selected = option.value === value;
        const textColor = selected ? "background" : "ink";

        return (
          <Pressable
            key={option.value}
            style={[styles.option, selected && styles.selected]}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <AppText weight="bold" size="lg" color={textColor}>
              {option.label}
            </AppText>
            {option.hint ? (
              <AppText size="xs" color={textColor}>
                {option.hint}
              </AppText>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
