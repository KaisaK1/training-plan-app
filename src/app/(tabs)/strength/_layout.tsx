import { Stack } from "expo-router";

export default function StrengthLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="[externalId]"
                options={{headerShown: false,}}
            />
        </Stack>
    );
}