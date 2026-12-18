import { Pressable, View } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./RangeSelector.styles";

interface RangeOption<T extends string | number> {
  value: T;
  label: string;
}

interface RangeSelectorProps<T extends string | number> {
  value: T;
  ranges: RangeOption<T>[];
  onChange: (value: T) => void;
}

export default function RangeSelector<T extends string | number>({
  value,
  ranges,
  onChange,
}: RangeSelectorProps<T>) {
  return (
    <View style={styles.segment}>
      {ranges.map((range) => {
        const selected = range.value === value;

        return (
          <Pressable
            key={range.value}
            style={[styles.segmentItem, selected && styles.segmentItemOn]}
            onPress={() => onChange(range.value)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <AppText
              size="sm"
              weight={selected ? "semibold" : "regular"}
              color={selected ? "ink" : "textSecondary"}
            >
              {range.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
