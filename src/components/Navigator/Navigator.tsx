import { View } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./Navigator.styles";
import { IconButton } from "../Button";

interface NavigatorProps {
  label: string;
  labelVariant?: "caption" | "heading";
  onPrev: () => void;
  onNext: () => void;
  canGoNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
}

export default function Navigator({
  label,
  labelVariant = "caption",
  onPrev,
  onNext,
  canGoNext = true,
  prevLabel = "Previous",
  nextLabel = "Next",
}: NavigatorProps) {
  return (
    <View style={styles.container}>
      <IconButton
        icon="chevron-back"
        variant="filled"
        accessibilityLabel={prevLabel}
        onPress={onPrev}
      />
      <AppText variant={labelVariant}>{label}</AppText>
      <IconButton
        icon="chevron-forward"
        variant="filled"
        accessibilityLabel={nextLabel}
        onPress={onNext}
        disabled={!canGoNext}
      />
    </View>
  );
}
