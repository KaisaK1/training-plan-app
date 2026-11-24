import { DefaultTheme, ThemeProvider , Stack} from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {Colors} from "@/constants/theme";

const AppTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: Colors.background,
        card: Colors.background,
    },
};

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <ThemeProvider value={AppTheme}>
                <Stack screenOptions={{ headerShown: false }} />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}