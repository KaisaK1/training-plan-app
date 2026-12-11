import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "../AppText";
import { Colors } from "@/constants";

type ProgressionIndicatorProps = {
  type: "INCREASE" | "DECREASE";
  previousWeightKg: number | null;
  suggestedWeightKg: number;
};

export default function ProgressionIndicator({
  type,
  previousWeightKg,
  suggestedWeightKg,
}: ProgressionIndicatorProps) {
  const increased = type === "INCREASE";
  const color = increased ? Colors.badgeText : Colors.error;
  const icon = increased ? "trending-up" : "trending-down";

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <Ionicons name={icon} size={16} color={color} />

      <AppText variant="caption" style={{ color }}>
        {`Weight ${increased ? "increased" : "decreased"} ${previousWeightKg} → ${suggestedWeightKg} kg`}
      </AppText>
    </View>
  );
}
