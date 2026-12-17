import {
  ActivitySheet,
  AddRaceSheet,
  AppText,
  ScreenSection,
  Screen,
  MonthGrid,
  ActivityCard,
  RaceList,
  Navigator,
  RaceFormData,
} from "@/components";
import {
  dateKey,
  formatDayLabel,
  formatTotalTime,
  parseLocalDate,
  parseRaceDate,
  confirmDestructive,
  groupBy,
} from "@/utils";
import {
  ActivityResponse,
  ActivityService,
  RaceResponse,
  RaceService,
} from "@/client";
import { useAsyncAction, useCalendarMonth, useFetch, useSheet } from "@/hooks";
import { createRace, updateRace } from "@/actions";

export default function CalendarScreen() {
  const calendar = useCalendarMonth();
  const activitySheet = useSheet<ActivityResponse>();
  const raceSheet = useSheet<RaceResponse>();

  const { data: activities, refetch: refetchActivities } = useFetch<
    ActivityResponse[]
  >(
    () =>
      ActivityService.getActivitiesForTimeRange(
        calendar.from.toISOString(),
        calendar.to.toISOString(),
      ),
    { key: dateKey(calendar.from) },
  );
  const { data: races, refetch: refetchRaces } = useFetch<RaceResponse[]>(() =>
    RaceService.getRaces(),
  );

  const plannedRaces = (races ?? []).filter(
    (race) => race.status === RaceResponse.status.PLANNED,
  );

  const raceKeys = new Set(
    plannedRaces.map((race) => dateKey(parseRaceDate(race.date))),
  );

  const activitiesByDay = groupBy(activities ?? [], (activity) =>
    dateKey(new Date(activity.startTime)),
  );

  const saveRace = useAsyncAction(
    async (data: RaceFormData) => {
      if (raceSheet.item) await updateRace(raceSheet.item.externalId, data);
      else await createRace(data);
      raceSheet.close();
      await refetchRaces();
    },
    { errorTitle: "Could not save race" },
  );

  const deleteRace = useAsyncAction(
    async (race: RaceResponse) => {
      await RaceService.deleteRace(race.externalId);
      await refetchRaces();
    },
    { errorTitle: "Could not remove race" },
  );

  const selectedActivities = activitiesByDay[calendar.selectedKey] ?? [];
  const dayTotal = selectedActivities.reduce(
    (sum, activity) => sum + (activity.movingTime ?? 0),
    0,
  );

  return (
    <Screen
      onRefresh={() =>
        Promise.allSettled([refetchActivities(), refetchRaces()])
      }
    >
      <ScreenSection>
        <Navigator
          label={calendar.month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
          labelVariant="heading"
          onPrev={() => calendar.changeMonth(-1)}
          onNext={() => calendar.changeMonth(1)}
          prevLabel="Previous month"
          nextLabel="Next month"
        />
        <MonthGrid
          grid={calendar.grid}
          selectedKey={calendar.selectedKey}
          todayKey={dateKey(new Date())}
          activitiesByDay={activitiesByDay}
          raceKeys={raceKeys}
          onSelectDate={calendar.selectDate}
        />
      </ScreenSection>

      <ScreenSection
        gap={8}
        title={formatDayLabel(parseLocalDate(calendar.selectedKey), {
          weekday: "long",
        })}
        action={
          dayTotal > 0 ? (
            <AppText variant="caption">
              {formatTotalTime(dayTotal)} total
            </AppText>
          ) : undefined
        }
      >
        {selectedActivities.length === 0 ? (
          <AppText variant="caption">No activities on this day</AppText>
        ) : (
          selectedActivities.map((activity) => (
            <ActivityCard
              key={activity.garminActivityId}
              activity={activity}
              onPress={() => activitySheet.open(activity)}
            />
          ))
        )}
      </ScreenSection>

      <RaceList
        races={plannedRaces}
        onAdd={() => raceSheet.open()}
        onEdit={raceSheet.open}
        onDelete={(race) =>
          confirmDestructive({
            title: "Remove race?",
            message: `"${race.name}" will be removed from your calendar.`,
            onConfirm: () => deleteRace.run(race),
          })
        }
      />

      <ActivitySheet
        visible={activitySheet.visible}
        activity={activitySheet.item ?? null}
        onClose={activitySheet.close}
      />
      <AddRaceSheet
        key={raceSheet.item?.externalId ?? "new"}
        visible={raceSheet.visible}
        editableRace={raceSheet.item}
        saving={saveRace.loading}
        onClose={raceSheet.close}
        onSave={saveRace.run}
      />
    </Screen>
  );
}
