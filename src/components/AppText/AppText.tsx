import { ReactNode } from "react";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";
import { Colors } from "@/constants";

const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 15,
  lg: 18,
  xl: 24,
  xxl: 34,
} as const;

const FONT_WEIGHTS = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

type ColorName = "ink" | "textSecondary" | "error" | "text" | "success";

const VARIANTS = {
  display: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: "ink",
  },
  title: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: "ink",
  },
  heading: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: "ink",
  },
  body: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    color: "ink",
  },
  caption: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    color: "textSecondary",
  },
  error: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    color: "error",
  },
} as const satisfies Record<
  string,
  { fontSize: number; fontWeight: TextStyle["fontWeight"]; color: ColorName }
>;

export type AppTextProps = Omit<TextProps, "style"> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof FONT_SIZES;
  weight?: keyof typeof FONT_WEIGHTS;
  color?: ColorName | (string & {});
  align?: TextStyle["textAlign"];
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
};

export default function AppText({
  variant = "body",
  size,
  weight,
  color,
  align,
  style,
  ...rest
}: AppTextProps) {
  const preset = VARIANTS[variant];

  const resolveColor = (value: string) => {
    if (value === "success") {
      return Colors.badgeText;
    }

    return value in Colors ? (Colors as Record<string, string>)[value] : value;
  };

  return (
    <Text
      {...rest}
      style={[
        {
          fontSize: size ? FONT_SIZES[size] : preset.fontSize,
          fontWeight: weight ? FONT_WEIGHTS[weight] : preset.fontWeight,
          color: resolveColor(color ?? preset.color),
        },
        align ? { textAlign: align } : null,
        style,
      ]}
    />
  );
}
