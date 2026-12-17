import { RaceFormData } from "@/components";
import { RaceService } from "@/client";
import { formatDate } from "@/utils";

function toSeconds(time: RaceFormData["goalTime"]) {
  if (!time) return undefined;
  const total =
    Number(time.hours) * 3600 +
    Number(time.minutes) * 60 +
    Number(time.seconds);
  return total > 0 ? total : undefined;
}

export function createRace({
  name,
  date,
  distance,
  priority,
  sport,
  goalTime,
  adaptPlan,
}: RaceFormData) {
  return RaceService.createRace({
    name,
    date: formatDate(date),
    type: sport,
    distance: distance * 1000,
    goalTime: toSeconds(goalTime),
    priority,
    adaptTrainingPlan: adaptPlan,
  });
}

export function updateRace(
  raceExternalId: string,
  { name, date, distance, priority, goalTime, adaptPlan }: RaceFormData,
) {
  return RaceService.updateRace(raceExternalId, {
    name,
    date: formatDate(date),
    distance: distance * 1000,
    goalTime: toSeconds(goalTime),
    priority,
    adaptTrainingPlan: adaptPlan,
  });
}
