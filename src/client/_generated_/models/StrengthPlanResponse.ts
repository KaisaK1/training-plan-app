/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthPlanExerciseResponse } from './StrengthPlanExerciseResponse';
export type StrengthPlanResponse = {
    externalId: string;
    name: string;
    active?: boolean;
    description?: string;
    source?: StrengthPlanResponse.source;
    exercises?: Array<StrengthPlanExerciseResponse>;
};
export namespace StrengthPlanResponse {
    export enum source {
        MANUAL = 'MANUAL',
        AI = 'AI',
    }
}
