/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthSessionExerciseResponse } from "./StrengthSessionExerciseResponse";
export type StrengthSessionResponse = {
  externalId: string;
  strengthPlanExternalId: string;
  planName: string;
  status: StrengthSessionResponse.status;
  startedAt: string;
  endedAt?: string;
  exercises?: Array<StrengthSessionExerciseResponse>;
  previousExercises?: Array<StrengthSessionExerciseResponse>;
  notes?: string;
};
export namespace StrengthSessionResponse {
  export enum status {
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED",
    CANCELED = "CANCELED",
  }
}
