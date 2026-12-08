import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    rows: { gap: 9 },
    row: { flexDirection: "row", alignItems: "center", gap: 10 },
    swatch: { width: 12, height: 12, borderRadius: 3 },
    label: { flex: 1 },
    pct: { width: 36 },
    compact: { flexDirection: "row", flexWrap: "wrap", columnGap: 12, rowGap: 4 },
    compactItem: { flexDirection: "row", alignItems: "center", gap: 4 },
    swatchSm: { width: 8, height: 8, borderRadius: 2 },
});