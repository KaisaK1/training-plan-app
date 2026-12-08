import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center" },
  sets: { gap: 8 },
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  exerciseName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.ink,
  },

  exerciseSub: {
    marginTop: 2,
    fontSize: 13,
    color: Colors.subtitle,
  },

  chevron: {
    fontSize: 20,
    color: Colors.subtitle,
    paddingLeft: 8,
  },

  headerLabels: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 10,
    paddingBottom: 6,
  },

  colLabel: {
    fontSize: 11,
    color: Colors.subtitle,
  },

  colCenter: {
    flex: 1,
    textAlign: "left",
  },

  addSet: {
    marginTop: 10,
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.borderDark,
    alignItems: "center",
    justifyContent: "center",
  },

  addSetText: {
    fontSize: 14,
    color: Colors.ink,
  },


  flex: { flex: 1 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  input: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.card,
    textAlign: "center",
    fontSize: 17,
    fontWeight: "600",
    color: Colors.ink,
    paddingVertical: 0,
  },

  inputDone: {
    backgroundColor: Colors.badgeBackground,
  },

  check: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },

  checkDone: {
    backgroundColor: Colors.badgeText,
    borderColor: Colors.badgeText,
  },

  checkMark: {
    fontSize: 20,
    color: "#FFFFFF",
  },

  steppers: { flexDirection: "row", gap: 20 },

  box: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.background,
    borderRadius: 10,
    padding: 6,
  },
});
