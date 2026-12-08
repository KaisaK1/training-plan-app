import {StyleSheet} from "react-native";
import {Colors} from "@/constants";

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: Colors.scrim,
    },
    sheet: {
        backgroundColor: Colors.card,
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 28,
    },
    handle: {
        alignSelf: "center",
        width: 40,
        height: 5,
        borderRadius: 3,
        backgroundColor: "#C9C7BF",
        marginBottom: 12,
    },
});