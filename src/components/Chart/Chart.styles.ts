import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  tooltip: {
    position: "absolute",
    alignItems: "center",
    zIndex: 10,
    elevation: 5,
  },
  tooltipText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "600",
    backgroundColor: Colors.tooltip,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    overflow: "hidden",
  },
});
