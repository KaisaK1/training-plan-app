import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 14,
        padding: 14,
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    exerciseName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.ink,
    },

    exerciseSub: {
        marginTop: 2,
        fontSize: 13,
        color: Colors.subtitle,
    },

    chevron: {
        fontSize: 20,
        color: Colors.subtitle,
        paddingLeft: 8,
    },

    headerLabels: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingTop: 10,
        paddingBottom: 6,
    },

    colLabel: {
        fontSize: 11,
        color: Colors.subtitle,
    },

    colCenter: {
        flex: 1,
        textAlign: 'left',
    },

    addSet: {
        marginTop: 10,
        minHeight: 44,
        borderRadius: 10,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.borderDark,
        alignItems: 'center',
        justifyContent: 'center',
    },

    addSetText: {
        fontSize: 14,
        color: Colors.ink,
    },
});
