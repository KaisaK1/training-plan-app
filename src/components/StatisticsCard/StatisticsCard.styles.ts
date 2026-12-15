import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
});
