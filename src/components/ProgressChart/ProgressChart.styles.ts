import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  tooltip: {
    position: "absolute",
    top: 0,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: Colors.ink,
  },
  tooltipWeek: { fontSize: 10, color: Colors.tooltip },
  tooltipValue: { fontSize: 15, fontWeight: "700", color: Colors.white },
  row: { flexDirection: "row" },
  axis: {
    width: 30,
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 120,
  },
  axisText: { fontSize: 11, color: Colors.subtitle },
});
