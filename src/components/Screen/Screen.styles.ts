import { StyleSheet } from 'react-native';
import { Colors } from '@/constants';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
    },
    subtitle: {
        marginTop: 8,
        color: Colors.subtitle,
    },
});
