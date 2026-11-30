import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    setRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    setNumber: {
        width: 20,
        fontSize: 14,
        color: Colors.subtitle,
    },

    setPrev: {
        width: 62,
        fontSize: 13,
        color: Colors.subtitle,
    },

    input: {
        flex: 1,
        height: 44,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        backgroundColor: Colors.card,
        textAlign: 'center',
        fontSize: 17,
        fontWeight: '600',
        color: Colors.ink,
        paddingVertical: 0,
    },

    inputDone: {
        backgroundColor: Colors.badgeBackground,
    },

    check: {
        width: 44,
        height: 44,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: Colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },

    checkDone: {
        backgroundColor: Colors.badgeText,
        borderColor: Colors.badgeText,
    },

    checkMark: {
        fontSize: 20,
        color: '#FFFFFF',
    },

    removeSet: {
        width: 36,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },

    removeSetText: {
        fontSize: 24,
        fontWeight: '400',
        color: Colors.alert,
    },
});
