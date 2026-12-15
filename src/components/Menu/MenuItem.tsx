import { Pressable, Text } from "react-native";
import { styles } from "./Menu.styles";

interface MenuItemProps {
  title: string;
  subtitle?: string;
  danger?: boolean;
  last?: boolean;
  disabled?: boolean;
  onPress: () => void;
}

export default function MenuItem({
  title,
  subtitle,
  danger = false,
  last = false,
  disabled = false,
  onPress,
}: MenuItemProps) {
  return (
    <Pressable
      style={[
        styles.item,
        !last && styles.itemBorder,
        disabled && styles.disabled,
      ]}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text style={[styles.title, danger && styles.danger]}>{title}</Text>

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </Pressable>
  );
}
