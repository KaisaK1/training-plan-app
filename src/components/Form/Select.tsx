import { useState } from "react";
import { Pressable, StyleProp, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "../AppText";
import { Colors } from "@/constants";
import FormField from "./FormField";
import { styles } from "./Form.styles";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
  style,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <FormField label={label}>
      <Pressable
        style={[styles.box, styles.boxRow, style, disabled && styles.disabled]}
        disabled={disabled}
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled }}
      >
        <AppText color={disabled ? "subtitle" : "ink"}>
          {selected?.label ?? value}
        </AppText>
        {!disabled && (
          <Ionicons
            name={open ? "chevron-up" : "chevron-down"}
            size={18}
            color={Colors.subtitle}
          />
        )}
      </Pressable>

      {open && !disabled && (
        <View style={styles.menu}>
          {options.map((option, i) => {
            const isSelected = option.value === value;

            return (
              <Pressable
                key={option.value}
                style={[
                  styles.item,
                  i < options.length - 1 && styles.itemDivider,
                  isSelected && styles.itemSelected,
                ]}
                onPress={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <AppText size="sm" weight={isSelected ? "bold" : "regular"}>
                  {option.label}
                </AppText>
                {isSelected && (
                  <Ionicons
                    name="checkmark"
                    size={18}
                    color={Colors.badgeText}
                  />
                )}
              </Pressable>
            );
          })}
        </View>
      )}
    </FormField>
  );
}
