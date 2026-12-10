import { DefaultTheme, ThemeProvider } from "expo-router";
import { Tabs } from "@/components";

export default function TabLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Tabs />
    </ThemeProvider>
  );
}
