import { View, Text } from 'react-native';
import { formatDuration } from '@/utils';
import { styles } from './SportList.styles';

interface Sport {
    sport: string;
    seconds: number;
}

interface SportListProps {
    sports: Sport[];
}

export default function SportList({ sports }: SportListProps) {
    const maxSport = Math.max(1, ...sports.map((sport) => sport.seconds));

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>
                Time by sport
            </Text>

            {sports.length === 0 ? (
                <Text style={styles.subtle}>
                    No activities yet this week
                </Text>
            ) : (
                sports.map((sport) => (
                    <View key={sport.sport}>
                        <View style={styles.sportHeader}>
                            <Text style={styles.sportName}>
                                {sport.sport}
                            </Text>

                            <Text style={styles.sportTime}>
                                {formatDuration(sport.seconds)}
                            </Text>
                        </View>

                        <View style={styles.track}>
                            <View
                                style={[
                                    styles.fill,
                                    {
                                        width: `${
                                            (sport.seconds / maxSport) * 100
                                        }%`,
                                    },
                                ]}
                            />
                        </View>
                    </View>
                ))
            )}
        </View>
    );
}
