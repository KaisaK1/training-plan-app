import { useState } from "react";
import { Platform, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { AppText } from "../AppText";
import { formatDayLabel } from "@/utils";
import FormField from "./FormField";
import { styles } from "./Form.styles";
import { DateTimePickerChangeEvent } from "@expo/ui/community/datetime-picker";

interface DateFieldProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  error?: string;
}

export default function DateField({
  label,
  value,
  onChange,
  minimumDate,
  error,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);

  const handleValueChange = (_event: DateTimePickerChangeEvent, date: Date) => {
    onChange(date);

    if (Platform.OS === "android") {
      setOpen(false);
    }
  };

  return (
    <FormField label={label} error={error}>
      <Pressable
        style={[styles.box, styles.boxRow]}
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${formatDayLabel(value, { year: true })}`}
      >
        <AppText>{formatDayLabel(value, { year: true })}</AppText>
        <AppText variant="caption" size="xs">
          Change date
        </AppText>
      </Pressable>

      {open && (
        <DateTimePicker
          value={value}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          themeVariant="light"
          minimumDate={minimumDate}
          onValueChange={handleValueChange}
        />
      )}
    </FormField>
  );
}
