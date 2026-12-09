/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthPlanExerciseResponse } from "./StrengthPlanExerciseResponse";
export type StrengthPlanResponse = {
  externalId: string;
  name: string;
  exercises?: Array<StrengthPlanExerciseResponse>;
  active: boolean;
  activeSessionExternalId?: string;
};
