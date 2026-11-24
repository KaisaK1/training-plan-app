import { View, Text, Pressable } from 'react-native';
import { formatWeekRange } from '@/utils';
import {styles} from "@/components/Navigator/Navigator.styles";

interface NavigatorProps {
    weekStart: string;
    currentWeekStart: string;
    onChangeWeek: (direction: -1 | 1) => void;
}

export default function Navigator({weekStart, currentWeekStart, onChangeWeek}: NavigatorProps) {
    const isCurrentOrFutureWeek = weekStart >= currentWeekStart;

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => onChangeWeek(-1)}
                style={styles.arrow}
                accessibilityRole="button"
                accessibilityLabel="Previous week"
            >
                <Text style={styles.arrowText}>‹</Text>
            </Pressable>

            <Text style={styles.range}>
                {formatWeekRange(weekStart)}
            </Text>

            <Pressable
                onPress={() => onChangeWeek(1)}
                disabled={isCurrentOrFutureWeek}
                style={[
                    styles.arrow,
                    isCurrentOrFutureWeek && styles.disabledArrow,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Next week"
                accessibilityState={{
                    disabled: isCurrentOrFutureWeek,
                }}
            >
                <Text style={styles.arrowText}>›</Text>
            </Pressable>
        </View>
    );
}
