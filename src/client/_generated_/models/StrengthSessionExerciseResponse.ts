/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthSessionSetResponse } from './StrengthSessionSetResponse';
export type StrengthSessionExerciseResponse = {
    externalId: string;
    exerciseExternalId: string;
    exerciseName: string;
    position?: number;
    sets?: Array<StrengthSessionSetResponse>;
};
