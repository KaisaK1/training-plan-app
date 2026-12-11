/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ExerciseRequest = {
  name: string;
  muscleGroup?: string;
  equipment?: ExerciseRequest.equipment;
  description?: string;
};
export namespace ExerciseRequest {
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
