import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    container: {
        marginTop: 26,
        gap: 12,
    },

    sectionTitle: {
        marginBottom: -4,
        fontSize: 15,
        fontWeight: '600',
        color: Colors.ink,
    },

    subtle: {
        marginTop: 6,
        fontSize: 14,
        color: Colors.textSecondary,
    },

    sportHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    sportName: {
        fontSize: 14,
        color: Colors.ink,
    },

    sportTime: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.ink,
    },

    track: {
        height: 8,
        marginTop: 5,
        borderRadius: 4,
        backgroundColor: Colors.track,
        overflow: 'hidden',
    },

    fill: {
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.ink,
    },
});
