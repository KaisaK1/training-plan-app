import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
  },

  content: {
    alignItems: "center",
    gap: 12,
  },

  pressed: { opacity: 0.85 },

  actions: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 8,
    marginLeft: 8,
  },
});
