import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  group: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    overflow: "hidden",
  },

  item: {
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: "center",
  },

  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },

  title: {
    fontSize: 16,
    color: Colors.ink,
  },

  subtitle: {
    marginTop: 1,
    fontSize: 12,
    color: Colors.subtitle,
  },

  danger: {
    color: Colors.error,
  },

  disabled: {
    opacity: 0.5,
  },

  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.chip,
    alignItems: "center",
    justifyContent: "center",
  },
});
