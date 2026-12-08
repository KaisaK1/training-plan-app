import { ReactNode } from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";
import { styles } from "./Card.styles";

export type CardPadding = "none" | "small" | "medium" | "large";

const PADDING: Record<CardPadding, number> = {
  none: 0,
  small: 10,
  medium: 14,
  large: 20,
};

export interface CardProps {
  children: ReactNode;
  padding?: CardPadding;
  direction?: "row" | "column";
  align?: ViewStyle["alignItems"];
  onPress?: PressableProps["onPress"];
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export default function Card({
  children,
  padding = "medium",
  direction = "row",
  align,
  onPress,
  accessibilityLabel,
  style,
}: CardProps) {
  const baseStyle = [
    styles.card,
    styles.content,
    {
      padding: PADDING[padding],
      flexDirection: direction,
      alignItems: align ?? (direction === "row" ? "center" : "stretch"),
    },
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        style={({ pressed }) => [baseStyle, pressed && styles.pressed, style]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View accessibilityLabel={accessibilityLabel} style={[baseStyle, style]}>
      {children}
    </View>
  );
}
