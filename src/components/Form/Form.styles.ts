import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  box: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.background,
    paddingHorizontal: 14,
  },
  boxRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  picker: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  field: { flex: 1, alignItems: "center" },
  durationInput: {
    width: "100%",
    height: 42,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
    color: Colors.ink,
  },
  colon: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.subtitle,
    marginBottom: 13,
  },

  row: { flexDirection: "row", gap: 8 },
  option: {
    flex: 1,
    minHeight: 58,
    borderRadius: 12,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    gap: 2,
  },
  selected: { backgroundColor: Colors.ink },

  disabled: { backgroundColor: Colors.chip },
  menu: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    overflow: "hidden",
  },
  item: {
    minHeight: 46,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  itemSelected: { backgroundColor: Colors.background },

  input: { fontSize: 15, color: Colors.ink },
  grow: { flex: 1 },
  suffix: {
    height: 48,
    minWidth: 60,
    borderRadius: 12,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
  },

  toggleBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
  },
  text: { flex: 1, gap: 3 },
});
