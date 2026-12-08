import { View } from "react-native";
import { ReactNode } from "react";
import { AppText } from "../AppText";

export default function ScreenHeader({
  title,
  left,
  right,
}: {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      {left}
      <AppText
        variant="display"
        size="xl"
        numberOfLines={1}
        style={{ flex: 1 }}
      >
        {title}
      </AppText>
      {right}
    </View>
  );
}
