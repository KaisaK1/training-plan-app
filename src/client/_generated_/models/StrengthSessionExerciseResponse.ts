/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExerciseResponse } from "./ExerciseResponse";
import type { StrengthSessionSetResponse } from "./StrengthSessionSetResponse";
export type StrengthSessionExerciseResponse = {
  externalId: string;
  exercise: ExerciseResponse;
  position: number;
  sets?: Array<StrengthSessionSetResponse>;
  suggestionType?: StrengthSessionExerciseResponse.suggestionType;
  previousWeightKg?: number;
};
export namespace StrengthSessionExerciseResponse {
  export enum suggestionType {
    INCREASE = "INCREASE",
    DECREASE = "DECREASE",
    MAINTAIN = "MAINTAIN",
    NO_HISTORY = "NO_HISTORY",
  }
}
