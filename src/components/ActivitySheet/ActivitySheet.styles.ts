import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  sheetLoading: { height: 200, alignItems: "center", justifyContent: "center" },
  scrollContent: { gap: 12, paddingBottom: 8 },
  sheetHeader: { flexDirection: "row", alignItems: "flex-start" },
  sportPill: {
    alignSelf: "flex-start",
    borderRadius: 99,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  sportPillText: { fontSize: 12, color: Colors.white },
  sheetTitle: {
    marginTop: 8,
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: Colors.ink,
  },
  sheetSub: { marginTop: 2, fontSize: 14, color: Colors.subtitle },

  statRow: { flexDirection: "row", gap: 8 },
  stat: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
  },
  statLabel: { fontSize: 12, color: Colors.subtitle },
  statValue: {
    marginTop: 2,
    fontSize: 20,
    fontWeight: "700",
    color: Colors.ink,
  },

  zones: { gap: 15 },
  blockTitle: { fontSize: 14, fontWeight: "700", color: Colors.ink },
  exerciseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 12,
    gap: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  exerciseName: { fontSize: 14, color: Colors.ink, flex: 1 },
  setsColumn: {
    alignItems: "flex-end",
    gap: 2,
  },
  exerciseSummary: { fontSize: 14, color: Colors.subtitle },
  tile: {
    flexGrow: 1,
    flexBasis: "47%",
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
  },
});
