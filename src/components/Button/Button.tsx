import { ReactNode } from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  PressableProps,
  StyleProp,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { Colors } from "@/constants";
import { styles } from "./Button.styles";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "danger" | "dashed";
export type ButtonSize = "small" | "medium" | "large";

export type ButtonIcon =
  ReactNode | ((ctx: { color: string; size: number }) => ReactNode);

export interface ButtonProps extends Omit<
  PressableProps,
  "style" | "children"
> {
  title: string;
  iconOnly?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  leftIcon?: ButtonIcon;
  rightIcon?: ButtonIcon;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const SIZES: Record<
  ButtonSize,
  { height: number; paddingHorizontal: number; fontSize: number; gap: number }
> = {
  small: { height: 36, paddingHorizontal: 14, fontSize: 14, gap: 6 },
  medium: { height: 46, paddingHorizontal: 18, fontSize: 16, gap: 8 },
  large: { height: 56, paddingHorizontal: 24, fontSize: 18, gap: 10 },
};

const VARIANTS: Record<
  ButtonVariant,
  {
    bg: string;
    text: string;
    border?: string;
    borderStyle?: "solid" | "dashed";
  }
> = {
  primary: { bg: Colors.ink, text: Colors.white },
  secondary: { bg: Colors.chip, text: Colors.ink },
  outline: { bg: "transparent", text: Colors.ink, border: Colors.ink },
  ghost: { bg: "transparent", text: Colors.ink },
  danger: { bg: Colors.error, text: Colors.white },
  dashed: {
    bg: "transparent",
    text: Colors.ink,
    border: Colors.borderDark,
    borderStyle: "dashed",
  },
};

export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  loading = false,
  loadingText,
  disabled = false,
  fullWidth = false,
  fullHeight = false,
  iconOnly = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityState,
  hitSlop,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const v = VARIANTS[variant];
  const s = SIZES[size];
  const transparent = v.bg === "transparent";

  const textColor = isDisabled ? Colors.disabledText : v.text;
  const label = loading && loadingText ? loadingText : title;
  const iconCtx = { color: textColor, size: s.fontSize + 6 };
  const renderIcon = (icon: ButtonIcon) =>
    typeof icon === "function" ? icon(iconCtx) : icon;
  const showLabel = !iconOnly && (!loading || !!loadingText);

  return (
    <Pressable
      {...rest}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
        ...accessibilityState,
      }}
      hitSlop={hitSlop ?? (size === "small" ? 6 : 0)}
      style={({ pressed }) => [
        styles.base,
        {
          height: fullHeight && !iconOnly ? "100%" : s.height,
          minHeight: s.height,
          ...(iconOnly
            ? { width: s.height, borderRadius: s.height / 2 }
            : { paddingHorizontal: s.paddingHorizontal }),
          alignSelf:
            (fullWidth || fullHeight) && !iconOnly ? "stretch" : "flex-start",
          backgroundColor:
            isDisabled && !transparent ? Colors.track : v.bg,
          borderColor: isDisabled ? Colors.track : v.border,
          borderWidth: v.border ? 1.5 : 0,
          borderStyle: v.borderStyle ?? "solid",
          opacity: pressed && !isDisabled ? 0.85 : 1,
        },
        style,
      ]}
    >
      <View style={[styles.content, { gap: s.gap }]}>
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : (
          renderIcon(leftIcon)
        )}
        {showLabel && (
          <Text
            numberOfLines={1}
            style={[
              styles.text,
              { color: textColor, fontSize: s.fontSize },
              textStyle,
            ]}
          >
            {label}
          </Text>
        )}
        {!loading && !iconOnly && renderIcon(rightIcon)}
      </View>
    </Pressable>
  );
}
