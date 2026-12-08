import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  icon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: Colors.raceBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, gap: 4 },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  name: { flexShrink: 1 },
  countdown: { alignItems: "center", justifyContent: "center", minWidth: 55 },
});
