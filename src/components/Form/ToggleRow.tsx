import { Switch, View } from "react-native";
import { AppText } from "../AppText";
import { Colors } from "@/constants";
import { styles } from "./Form.styles";

interface ToggleRowProps {
  title: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export default function ToggleRow({
  title,
  subtitle,
  value,
  onValueChange,
}: ToggleRowProps) {
  return (
    <View style={styles.toggleBox}>
      <View style={styles.text}>
        <AppText variant="title">{title}</AppText>
        {subtitle ? (
          <AppText variant="caption" size="xs">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={title}
        trackColor={{ true: Colors.badgeText, false: Colors.chip }}
      />
    </View>
  );
}
