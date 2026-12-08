import { Pressable } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./ExercisePicker.styles";

export default function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <AppText size="sm" weight="medium" color={selected ? "white" : "ink"}>
        {label}
      </AppText>
    </Pressable>
  );
}
