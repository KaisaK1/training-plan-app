import { ActivityResponse } from "@/client";
import { View } from "react-native";
import { formatDuration, getSport } from "@/utils";
import { Card } from "../Card";
import { AppText } from "../AppText";

export default function ActivityCard({
  activity,
  onPress,
}: {
  activity: ActivityResponse;
  onPress: () => void;
}) {
  const sport = getSport(activity.activityType);
  return (
    <Card onPress={onPress}>
      <View
        style={{
          width: 10,
          height: 44,
          borderRadius: 3,
          backgroundColor: sport.color,
        }}
      />
      <View style={{ flex: 1 }}>
        <AppText variant="title" numberOfLines={1}>
          {activity.name}
        </AppText>
        <AppText variant="caption" size="xs">
          {sport.label}
        </AppText>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <AppText variant="title">{formatDuration(activity.movingTime)}</AppText>
        {activity.avgHeartRate != null && (
          <AppText variant="caption" size="xs">
            {activity.avgHeartRate} bpm
          </AppText>
        )}
      </View>
    </Card>
  );
}
