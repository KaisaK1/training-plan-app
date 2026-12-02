/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RaceUpdateRequest = {
  name?: string;
  date?: string;
  priority?: RaceUpdateRequest.priority;
  distance?: number;
  goalTime?: number;
  location?: string;
  notes?: string;
  adaptTrainingPlan?: boolean;
};
export namespace RaceUpdateRequest {
  export enum priority {
    A = "A",
    B = "B",
    C = "C",
  }
}
