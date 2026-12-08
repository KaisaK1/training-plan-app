import { ComponentProps } from "react";
import { Ionicons } from "@expo/vector-icons";
import Button, { ButtonProps } from "./Button";

type IconName = ComponentProps<typeof Ionicons>["name"];

export interface IconButtonProps extends Omit<
  ButtonProps,
  | "title"
  | "iconOnly"
  | "variant"
  | "leftIcon"
  | "rightIcon"
  | "loadingText"
  | "fullWidth"
  | "fullHeight"
  | "textStyle"
> {
  icon: IconName;
  accessibilityLabel: string;
  variant?: "plain" | "filled";
  iconSize?: number;
  color?: string;
}

export default function IconButton({
  icon,
  accessibilityLabel,
  variant = "plain",
  iconSize,
  color,
  disabled,
  ...rest
}: IconButtonProps) {
  return (
    <Button
      {...rest}
      iconOnly
      title={accessibilityLabel}
      disabled={disabled}
      variant={variant === "filled" ? "secondary" : "ghost"}
      leftIcon={({ color: resolved, size }) => (
        <Ionicons
          name={icon}
          size={iconSize ?? size}
          color={color && !disabled ? color : resolved}
        />
      )}
    />
  );
}
