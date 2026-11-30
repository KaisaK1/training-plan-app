import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    sectionTitle: {
        marginTop: 22,
        marginBottom: 8,
        fontSize: 15,
        fontWeight: '600',
        color: Colors.ink,
    },

    zoneBar: {
        flexDirection: 'row',
        height: 22,
        borderRadius: 6,
        overflow: 'hidden',
        gap: 2,
        backgroundColor: Colors.track,
    },

    legend: {
        marginTop: 14,
        gap: 9,
    },

    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    swatch: {
        width: 12,
        height: 12,
        borderRadius: 3,
    },

    legendLabel: {
        flex: 1,
        fontSize: 14,
        color: Colors.ink,
    },

    legendTime: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.ink,
    },

    legendPct: {
        width: 36,
        textAlign: 'right',
        fontSize: 14,
        color: Colors.textSecondary,
    },
});
