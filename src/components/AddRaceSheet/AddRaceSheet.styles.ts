import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: Colors.scrim,
  },

  sheet: {
    maxHeight: "92%",
    backgroundColor: Colors.card,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 26,
  },

  handle: {
    alignSelf: "center",
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#C9C7BF",
    marginBottom: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: Colors.ink,
  },

  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    fontSize: 18,
    color: Colors.ink,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.subtitle,
    marginBottom: 7,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.background,
    paddingHorizontal: 14,
    fontSize: 15,
    color: Colors.ink,
  },

  inputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  inputText: {
    fontSize: 15,
    color: Colors.ink,
  },

  secondaryText: {
    fontSize: 12,
    color: Colors.subtitle,
  },

  // Sport dropdown

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownArrow: {
    fontSize: 20,
    color: Colors.subtitle,
  },

  dropdownMenu: {
    marginTop: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    overflow: "hidden",
  },

  editMode: {
    backgroundColor: Colors.chip,
  },

  editModeText: {
    fontSize: 15,
    color: Colors.subtitle,
  },

  dropdownItem: {
    minHeight: 46,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },

  dropdownItemSelected: {
    backgroundColor: Colors.background,
  },

  dropdownText: {
    fontSize: 14,
    color: Colors.ink,
  },

  dropdownTextSelected: {
    fontWeight: "700",
  },

  checkmark: {
    color: Colors.badgeText,
    fontSize: 17,
    fontWeight: "700",
  },

  // Distance

  distanceRow: {
    flexDirection: "row",
    gap: 8,
  },

  distanceInput: {
    flex: 1,
  },

  unitBox: {
    height: 48,
    minWidth: 60,
    borderRadius: 12,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
  },

  unitText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.ink,
  },

  helper: {
    marginTop: 5,
    fontSize: 11,
    color: Colors.subtitle,
  },

  priorityRow: {
    flexDirection: "row",
    gap: 8,
  },

  priority: {
    flex: 1,
    minHeight: 58,
    borderRadius: 12,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
  },

  priorityOn: {
    backgroundColor: Colors.ink,
  },

  priorityLetter: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.ink,
  },

  priorityHint: {
    marginTop: 2,
    fontSize: 10,
    color: Colors.ink,
  },

  priorityTextOn: {
    color: Colors.background,
  },

  // Goal duration

  timePicker: {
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

  timeField: {
    flex: 1,
    alignItems: "center",
  },

  timeInput: {
    width: "100%",
    height: 42,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
    color: Colors.ink,
  },

  timeUnit: {
    fontSize: 10,
    color: Colors.subtitle,
    marginTop: 2,
  },

  timeColon: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.subtitle,
    marginBottom: 13,
  },

  toggleBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
  },

  toggleTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.ink,
  },

  toggleSub: {
    marginTop: 3,
    fontSize: 12,
    color: Colors.subtitle,
  },

  primaryButton: {
    minHeight: 50,
    borderRadius: 12,
    backgroundColor: Colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.background,
  },

  disabled: {
    opacity: 0.45,
  },

  error: {
    marginTop: 5,
    fontSize: 12,
    color: Colors.error,
  },
});
