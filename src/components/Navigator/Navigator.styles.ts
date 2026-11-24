import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },

    arrow: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.track,
    },

    arrowText: {
        fontSize: 26,
        lineHeight: 30,
        color: Colors.ink,
    },

    disabledArrow: {
        opacity: 0.3,
    },

    range: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
});
