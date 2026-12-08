import { ReactNode } from "react";
import { View } from "react-native";
import { AppText } from "../AppText";

interface FormFieldProps {
  label?: string;
  error?: string;
  helper?: string;
  children: ReactNode;
}

export default function FormField({
  label,
  error,
  helper,
  children,
}: FormFieldProps) {
  return (
    <View style={{ gap: 6 }}>
      {label ? (
        <AppText size="xs" weight="semibold" color="subtitle">
          {label}
        </AppText>
      ) : null}
      {children}
      {error ? (
        <AppText variant="error" size="xs">
          {error}
        </AppText>
      ) : helper ? (
        <AppText variant="caption" size="xs">
          {helper}
        </AppText>
      ) : null}
    </View>
  );
}
