import { ScrollView, View } from "react-native";
import Chip from "./Chip";
import { styles } from "./ExercisePicker.styles";

export default function ChipGroup({
  options,
  selected,
  onToggle,
  scrollable,
}: {
  options: readonly string[];
  selected: string[];
  onToggle: (option: string) => void;
  scrollable?: boolean;
}) {
  const chips = options.map((option) => (
    <Chip
      key={option}
      label={option}
      selected={selected.includes(option)}
      onPress={() => onToggle(option)}
    />
  ));
  return scrollable ? (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {chips}
    </ScrollView>
  ) : (
    <View style={[styles.row, { flexWrap: "wrap" }]}>{chips}</View>
  );
}
