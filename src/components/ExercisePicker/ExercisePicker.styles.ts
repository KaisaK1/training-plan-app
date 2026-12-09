import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background, padding: 20, gap: 12 },
  list: { gap: 10, flexGrow: 1 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: Colors.chip,
  },
  selected: { backgroundColor: Colors.ink },
  row: { flexDirection: "row", gap: 9 },
  wrap: { flexWrap: "wrap" },
  scroll: { flexGrow: 0, flexShrink: 0 },
});
