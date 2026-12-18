import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  metricHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
    marginTop: 2,
  },
  chip: {
    borderRadius: 99,
    paddingVertical: 3,
    paddingHorizontal: 9,
  },
  axisLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
});
