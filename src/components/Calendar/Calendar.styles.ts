import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: Colors.background },
    content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 },

    monthRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    monthTitle: { fontSize: 20, fontWeight: '700', color: Colors.ink },
    monthNav: { flexDirection: 'row' },
    navButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navText: { fontSize: 26, color: Colors.ink },

    weekRow: { flexDirection: 'row', marginBottom: 4 },
    weekday: {
        flex: 1,
        textAlign: 'center',
        fontSize: 12,
        color: Colors.subtitle,
    },

    grid: { flexDirection: 'row', flexWrap: 'wrap' },
    cell: { width: `${100 / 7}%`, height: 48, alignItems: 'center', gap: 3 },
    dayCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dayCircleSelected: { backgroundColor: Colors.ink },
    dayCircleToday: { borderWidth: 1.5, borderColor: Colors.ink },
    dayText: { fontSize: 14, color: Colors.ink },
    dayTextOut: { color: Colors.subtitle, opacity: 0.55 },
    dayTextSelected: { color: Colors.background, fontWeight: '700' },
    dotsRow: { flexDirection: 'row', gap: 3, height: 7 },
    dot: { width: 7, height: 7, borderRadius: 3.5 },

    legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    legendText: { fontSize: 12, color: Colors.subtitle },

    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: 18,
        marginBottom: 8,
    },
    dayTitle: { fontSize: 16, fontWeight: '700', color: Colors.ink },
    dayTotal: { fontSize: 13, color: Colors.subtitle },
    emptyText: { fontSize: 14, color: Colors.subtitle, paddingVertical: 16 },

    activityCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 14,
        padding: 12,
    },
    activityBar: { width: 10, height: 44, borderRadius: 3 },
    activityTitle: { fontSize: 15, fontWeight: '700', color: Colors.ink },
    activitySub: { marginTop: 2, fontSize: 13, color: Colors.subtitle },
    activityDuration: { fontSize: 15, fontWeight: '700', color: Colors.ink },
    activityHr: { marginTop: 2, fontSize: 12, color: Colors.subtitle },
});
