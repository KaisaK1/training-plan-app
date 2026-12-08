import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  weekRow: { flexDirection: "row" },
  weekday: { flex: 1 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  cell: { width: `${100 / 7}%`, height: 48, alignItems: "center", gap: 3 },
  day: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  daySelected: { backgroundColor: Colors.ink },
  dayToday: { borderWidth: 1.5, borderColor: Colors.ink },
  dots: { flexDirection: "row", gap: 3, height: 7 },
});
