import {Text, View} from 'react-native';
import type { ReactNode } from 'react';
import {styles} from "@/components/Screen/Screen.styles";

interface ScreenProps {
    children?: ReactNode;
}

export default function Screen({ children }: Readonly<ScreenProps>) {
    return (
        <View style={styles.container}>
            {children ?? <>
                <Text style={styles.title}>Coming soon</Text>
                <Text style={styles.subtitle}>
                    This feature is currently under development.
                </Text>
            </>}
        </View>
    );
}
