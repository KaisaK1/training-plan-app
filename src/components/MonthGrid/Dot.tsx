import { View } from "react-native";

export default function Dot({
  color,
  size = 7,
  dimmed,
}: {
  color: string;
  size?: number;
  dimmed?: boolean;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity: dimmed ? 0.4 : 1,
      }}
    />
  );
}
