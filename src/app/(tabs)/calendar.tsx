import { useState } from "react";
import { AddRaceSheet, Calendar } from "@/components";
import { useFetch } from "@/hooks";
import {
  ActivityResponse,
  ActivityService,
  RaceCreateRequest,
  RaceResponse,
  RaceService,
} from "@/client";
import { dateKey } from "@/utils";
import {
  parseGoalTime,
  toLocalDateString,
} from "@/components/AddRaceSheet/AddRaceSheet";

export default function CalendarScreen() {
  const today = new Date();
  const [month, setMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedKey, setSelectedKey] = useState(dateKey(today));

  const [detail, setDetail] = useState<ActivityResponse | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const [raceSheet, setRaceSheet] = useState(false);
  const [editingRace, setEditingRace] = useState<RaceResponse | null>(null);

  const from = new Date(month.getFullYear(), month.getMonth(), 1);
  const to = new Date(month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59);

  const { data: activities } = useFetch<ActivityResponse[]>(
    () =>
      ActivityService.getActivitiesForTimeRange(
        from.toISOString(),
        to.toISOString(),
      ),
    {
      key: from.toString(),
    },
  );

  const { data: races } = useFetch<RaceResponse[]>(() =>
    RaceService.getRaces(),
  );

  const plannedRaces = races?.filter(
    (race) => race.status == RaceResponse.status.PLANNED,
  );

  const groupedActivities: Record<string, ActivityResponse[]> = {};
  (activities ?? []).forEach((activity) => {
    const key = dateKey(new Date(activity.startTime));

    (groupedActivities[key] ??= []).push(activity);
  });

  const onChangeMonth = (delta: number) => {
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1));
  };

  const onSelectDate = (date: Date) => {
    setSelectedKey(dateKey(date));

    setMonth((m) =>
      m.getMonth() === date.getMonth() && m.getFullYear() === date.getFullYear()
        ? m
        : new Date(date.getFullYear(), date.getMonth(), 1),
    );
  };

  const onOpenActivity = (activityId: string) => {
    const activity = activities?.find((a) => a.garminActivityId === activityId);

    if (activity) {
      setDetail(activity);
      setDetailVisible(true);
    }
  };

  const onAddRace = () => {
    setEditingRace(null);
    setRaceSheet(true);
  };

  const onEditRace = (race: RaceResponse) => {
    setEditingRace(race);
    setRaceSheet(true);
  };

  const onSaveRace = async (race: RaceCreateRequest) => {
    try {
      const payload = {
        adaptTrainingPlan: race.adaptTrainingPlan,
        name: race.name.trim(),
        date: toLocalDateString(race.date),
        type: race.type,
        priority: race.priority,
        distance: race.distance,
        goalTime: race.goalTime,
      };

      if (editingRace) {
        await RaceService.updateRace(editingRace.externalId, payload);
      } else {
        await RaceService.createRace(payload);
      }

      setRaceSheet(false);
      setEditingRace(null);
    } catch (error) {
      console.error("Failed to save race:", error);
    }
  };

  const onCancelRace = async (externalId: string) => {
    try {
      await RaceService.deleteRace(externalId);
      setRaceSheet(false);
    } catch (error) {
      console.error("Failed to cancel race:", error);
    }
  };

  return (
    <>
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
        races={plannedRaces ?? []}
        onAddRace={onAddRace}
        onEditRace={onEditRace}
        onCancelRace={onCancelRace}
      />

      <AddRaceSheet
        visible={raceSheet}
        initial={editingRace ?? undefined}
        onClose={() => {
          setRaceSheet(false);
          setEditingRace(null);
        }}
        onSave={onSaveRace}
      />
    </>
  );
}
