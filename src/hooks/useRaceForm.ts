// hooks/useRaceForm.ts
import {
  addDays,
  parseLocalDate,
  startOfToday,
  toLocalDateString,
} from "@/utils";
import { RaceCreateRequest, RaceResponse } from "@/client";
import { parseDuration, toDurationParts } from "@/utils/duration";
import { useEffect, useState } from "react";

const initialValues = (race?: RaceResponse) => ({
  name: race?.name ?? "",
  date: race?.date ? parseLocalDate(race.date) : addDays(startOfToday(), 30),
  sport: race?.type ?? RaceResponse.type.RUNNING,
  distance: race?.distance != null ? race.distance / 1000 : undefined,
  priority: race?.priority ?? RaceResponse.priority.A,
  goalTime: toDurationParts(race?.goalTime),
  adaptPlan: race?.adaptTrainingPlan ?? true,
});
type RaceFormValues = ReturnType<typeof initialValues>;

export function useRaceForm(
  initial: RaceResponse | undefined,
  visible: boolean,
) {
  const [values, setValues] = useState(() => initialValues(initial));

  useEffect(() => {
    if (visible) setValues(initialValues(initial));
  }, [visible, initial]);

  const set = <K extends keyof RaceFormValues>(
    key: K,
    value: RaceFormValues[K],
  ) => setValues((v) => ({ ...v, [key]: value }));

  const distanceKm = values.distance;
  const goal = parseDuration(values.goalTime);

  const errors = {
    date:
      values.date < startOfToday() ? "Pick a date in the future" : undefined,
    distance: distanceKm === 0 ? "Enter a distance greater than zero" : undefined,
    goalTime: goal.valid
      ? undefined
      : "Minutes and seconds must be between 00 and 59",
  };

  const canSave =
      values.name.trim() !== "" && !!distanceKm && !errors.date && !errors.goalTime;

  const toRequest = (): RaceCreateRequest => ({
    name: values.name.trim(),
    date: toLocalDateString(values.date),
    type: values.sport,
    distance: (distanceKm ?? 0) * 1000,
    priority: values.priority,
    goalTime: goal.seconds,
    adaptTrainingPlan: values.adaptPlan,
  });

  return { values, set, errors, canSave, toRequest };
}
