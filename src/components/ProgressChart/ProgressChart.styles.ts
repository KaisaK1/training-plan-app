import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    tooltipLane: { height: 46, marginBottom: 4 },
    tooltip: {
        position: 'absolute',
        top: 0,
        paddingVertical: 6,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: Colors.ink,
    },
    tooltipWeek: { fontSize: 11, color: Colors.tooltip },
    tooltipValue: { fontSize: 15, fontWeight: '700', color: Colors.white },

    row: { flexDirection: 'row' },
    plot: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 4,
        borderBottomWidth: 1,
        borderBottomColor: Colors.track,
        height: 120,
    },
    barSlot: { flex: 1, height: '100%', justifyContent: 'flex-end' },
    bar: { width: '100%', borderTopLeftRadius: 3, borderTopRightRadius: 3 },
    axis: {
        width: 30,
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 120,
    },
    axisText: { fontSize: 11, color: Colors.subtitle },
});
