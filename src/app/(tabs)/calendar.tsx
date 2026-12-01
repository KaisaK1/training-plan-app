import { useState } from 'react';
import { Calendar } from "@/components";
import { useFetch } from "@/hooks";
import { ActivityResponse, ActivityService } from "@/client";
import { dateKey } from "@/utils";

export default function CalendarScreen() {
    const today = new Date();
    const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selectedKey, setSelectedKey] = useState(dateKey(today));

    const [detail, setDetail] = useState<ActivityResponse | null>(null);
    const [detailVisible, setDetailVisible] = useState(false);

    const from = new Date(month.getFullYear(), month.getMonth(), 1);
    const to = new Date(month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59);

    const toLocalDateTimeString = (date: Date) => {
        const pad = (n: number) => String(n).padStart(2, '0');

        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    };

    const { data: activities } = useFetch<ActivityResponse[]>(
        () => ActivityService.getActivitiesForTimeRange(toLocalDateTimeString(from), toLocalDateTimeString(to)),
        {
            key: from.toString()
        }
    );

    const groupedActivities: Record<string, ActivityResponse[]> = {};
    (activities ?? []).forEach((activity) => {
        const key = dateKey(new Date(activity.startTime));

        (groupedActivities[key] ??= []).push(activity);
    });

    const onChangeMonth = (delta: number) => {
        setMonth((m) =>
            new Date(m.getFullYear(), m.getMonth() + delta, 1)
        );
    };

    const onSelectDate = (date: Date) => {
        setSelectedKey(dateKey(date));

        setMonth((m) =>
            m.getMonth() === date.getMonth() &&
            m.getFullYear() === date.getFullYear()
                ? m
                : new Date(date.getFullYear(), date.getMonth(), 1)
        );
    };

    const onOpenActivity = (activityId: string) => {
        const activity = activities?.find(
            (a) => a.garminActivityId === activityId
        );

        if (activity) {
            setDetail(activity);
            setDetailVisible(true);
        }
    };

    return (
        <Calendar
            month={month}
            selectedKey={selectedKey}
            todayKey={dateKey(today)}
            groupedActivities={groupedActivities}
            detail={detail}
            detailVisible={detailVisible}
            onSelectDate={onSelectDate}
            onChangeMonth={onChangeMonth}
            onOpenActivity={onOpenActivity}
            onCloseDetail={() => setDetailVisible(false)}
        />
    );
}
