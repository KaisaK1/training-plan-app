import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    modalRoot: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: Colors.scrim,
    },
    sheet: {
        maxHeight: '85%',
        backgroundColor: Colors.card,
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 28,
    },
    handle: {
        alignSelf: 'center',
        width: 40,
        height: 5,
        borderRadius: 3,
        backgroundColor: '#C9C7BF',
        marginBottom: 12,
    },
    sheetLoading: {
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sheetHeader: { flexDirection: 'row', alignItems: 'flex-start' },
    sportPill: {
        alignSelf: 'flex-start',
        borderRadius: 99,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    sportPillText: { fontSize: 12, color: Colors.white },
    sheetTitle: {
        marginTop: 8,
        fontSize: 26,
        fontWeight: '700',
        letterSpacing: -0.5,
        color: Colors.ink,
    },
    sheetSub: { marginTop: 2, fontSize: 14, color: Colors.subtitle },
    closeButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.track,
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeText: { fontSize: 18, color: Colors.ink },

    statRow: { flexDirection: 'row', gap: 8 },
    stat: {
        flex: 1,
        backgroundColor: Colors.background,
        borderRadius: 12,
        padding: 12,
    },
    statLabel: { fontSize: 12, color: Colors.subtitle },
    statValue: {
        marginTop: 2,
        fontSize: 20,
        fontWeight: '700',
        color: Colors.ink,
    },

    blockTitle: { fontSize: 14, fontWeight: '700', color: Colors.ink },
    zoneLegend: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        columnGap: 12,
        rowGap: 4,
    },
    zoneLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    zoneSwatch: { width: 8, height: 8, borderRadius: 2 },
    zoneLegendText: { fontSize: 12, color: Colors.subtitle },

    exerciseRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 9,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: Colors.border,
    },
    exerciseName: { fontSize: 14, color: Colors.ink },
    exerciseSummary: { fontSize: 14, color: Colors.subtitle },

    primaryButton: {
        marginTop: 4,
        minHeight: 48,
        borderRadius: 12,
        backgroundColor: Colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.background,
    },
});
