import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between" },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.track,
    overflow: "hidden",
  },
  fill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.ink,
  },
});
