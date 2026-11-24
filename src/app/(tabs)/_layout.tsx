import { DefaultTheme, ThemeProvider } from 'expo-router';
import { Tabs } from '@/components';

export const unstable_settings = {
    anchor: 'dashboard',
};

export default function TabLayout() {
    return (
        <ThemeProvider value={DefaultTheme}>
            <Tabs />
        </ThemeProvider>
    );
}