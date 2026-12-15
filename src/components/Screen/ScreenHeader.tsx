import { View } from "react-native";
import { ReactNode } from "react";
import { AppText } from "../AppText";

export default function ScreenHeader({
  title,
  left,
  right,
  subtitle,
}: {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
  subtitle?: string;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      {left}
      <View style={{ flex: 1, minWidth: 0 }}>
        <AppText
          variant="display"
          size="xl"
          numberOfLines={1}
          style={{ flex: 1 }}
        >
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="caption" numberOfLines={1}>
            {subtitle}
          </AppText>
        )}
      </View>
      {right}
    </View>
  );
}
