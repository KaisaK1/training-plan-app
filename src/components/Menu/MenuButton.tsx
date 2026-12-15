import { Pressable } from "react-native";
import { styles } from "./Menu.styles";
import { AppText } from "../AppText";

interface MenuButtonProps {
  onPress: () => void;
}

export default function MenuButton({ onPress }: MenuButtonProps) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
      accessibilityRole="button"
    >
      <AppText variant="title" size="lg">
        ⋯
      </AppText>
    </Pressable>
  );
}
