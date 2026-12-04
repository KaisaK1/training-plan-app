import { StyleSheet } from "react-native";
import {Colors} from "@/constants";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 24,
        paddingTop: 48,
        paddingBottom: 28,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    title: {
        fontSize: 27,
        fontWeight: "700",
        color: Colors.ink,
        letterSpacing: -0.5,
    },
    closeText: {
        fontSize: 16,
        color: Colors.ink,
    },
    searchInput: {
        height: 56,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 18,
        fontSize: 16,
        color: Colors.ink,
        marginBottom: 16,
    },
    categories: {
        gap: 9,
        paddingBottom: 16,
    },
    categoryChip: {
        paddingHorizontal: 17,
        paddingVertical: 12,
        backgroundColor: Colors.chip,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
    },
    selectedChip: {
        backgroundColor: Colors.ink,
    },
    categoryText: {
        fontSize: 15,
        color: Colors.ink,
        fontWeight: "500",
    },
    selectedChipText: {
        color: Colors.white,
    },
    list: {
        paddingBottom: 12,
    },
    exerciseRow: {
        minHeight: 86,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    exerciseInfo: {
        flex: 1,
    },
    exerciseName: {
        fontSize: 18,
        fontWeight: "700",
        color: Colors.ink,
        marginBottom: 3,
    },
    exerciseDetails: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    addButton: {
        height: 56,
        width: 56,
        borderRadius: 17,
        backgroundColor: Colors.ink,
        justifyContent: "center",
        alignItems: "center",
    },
    customButton: {
        height: 58,
        borderRadius: 15,
        borderWidth: 1.3,
        borderColor: Colors.ink,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 12,
    },
    customButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: Colors.ink,
    },
    emptyList: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyText: {
        color: Colors.textSecondary,
        fontSize: 15,
        textAlign: "center",
    },
    createContent: {
        flexGrow: 1,
        paddingTop: 12,
        paddingBottom: 24,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: Colors.ink,
        marginBottom: 10,
        marginTop: 18,
    },
    helperText: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginBottom: 12,
    },
    input: {
        minHeight: 54,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.white,
        paddingHorizontal: 16,
        fontSize: 16,
        color: Colors.ink,
    },
    descriptionInput: {
        height: 110,
        paddingTop: 14,
    },
    categoryGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    createButton: {
        height: 56,
        backgroundColor: Colors.ink,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 32,
    },
    createButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: "600",
    },
    disabledButton: {
        opacity: 0.6,
    },
    cancelButton: {
        height: 52,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 12,
    },
    cancelText: {
        color: Colors.textSecondary,
        fontSize: 15,
    },
});