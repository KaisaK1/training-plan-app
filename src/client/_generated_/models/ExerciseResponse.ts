/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ExerciseResponse = {
  externalId: string;
  name: string;
  muscleGroup?: string;
  equipment?: ExerciseResponse.equipment;
  description?: string;
  prWeight?: number;
  prReps?: number;
  prAchievedAt?: string;
};
export namespace ExerciseResponse {
  export enum equipment {
    BARBELL = "BARBELL",
    DUMBBELL = "DUMBBELL",
    MACHINE = "MACHINE",
    CABLE = "CABLE",
    SMITH_MACHINE = "SMITH_MACHINE",
    KETTLEBELL = "KETTLEBELL",
    MEDICINE_BALL = "MEDICINE_BALL",
    BODYWEIGHT = "BODYWEIGHT",
    OTHER = "OTHER",
  }
}
