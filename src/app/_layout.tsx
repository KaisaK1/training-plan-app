import { useEffect, useState } from "react";
import { DefaultTheme, ThemeProvider, Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Colors } from "@/constants/theme";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { initializeApi } from "@/api/initializeApi";

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.background,
    card: Colors.background,
  },
};

export default function RootLayout() {
  const [apiReady, setApiReady] = useState(false);

  useEffect(() => {
    initializeApi()
      .then(() => setApiReady(true))
      .catch((error) => {
        console.error("API initialization failed:", error);
      });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={AppTheme}>
          {apiReady ? <Stack screenOptions={{ headerShown: false }} /> : <></>}
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
