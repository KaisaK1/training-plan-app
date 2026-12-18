import { Card } from "../Card";
import { View } from "react-native";
import { AppText } from "../AppText";

interface NavigationCardProps {
  title: string;
  caption?: string;
  value?: string;
  onPress: () => void;
}

export default function NavigationCard({
  title,
  caption,
  value,
  onPress,
}: NavigationCardProps) {
  return (
    <Card onPress={onPress} style={{ minHeight: "50" }}>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="title">{title}</AppText>
        {caption ? <AppText variant="caption">{caption}</AppText> : null}
      </View>

      {value ? (
        <AppText variant="caption" size="md">
          {value}
        </AppText>
      ) : null}

      <AppText variant="heading" size="xl" style={{ marginLeft: 8 }}>
        ›
      </AppText>
    </Card>
  );
}
