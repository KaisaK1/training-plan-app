import { Colors } from "@/constants";
import { View } from "react-native";
import { AppText } from "../AppText";

export default function Badge({
  label,
  color,
  textColor = Colors.white,
}: {
  label: string;
  color: string;
  textColor?: string;
}) {
  return (
    <View
      style={{
        alignSelf: "flex-start",
        borderRadius: 99,
        paddingVertical: 3,
        paddingHorizontal: 9,
        backgroundColor: color,
      }}
    >
      <AppText size="xs" weight="bold" color={textColor}>
        {label}
      </AppText>
    </View>
  );
}
