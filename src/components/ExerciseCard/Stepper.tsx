import { View } from "react-native";
import { IconButton } from "../Button";
import { AppText } from "../AppText";
import { styles } from "./ExerciseCard.styles";

interface StepperProps {
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}

export default function Stepper({
  label,
  value,
  min = 1,
  onChange,
}: StepperProps) {
  return (
    <View style={styles.box}>
      <IconButton
        icon="remove"
        size="small"
        accessibilityLabel={`Decrease ${label}`}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <AppText variant="heading">{value}</AppText>
      <IconButton
        icon="add"
        size="small"
        accessibilityLabel={`Increase ${label}`}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}
