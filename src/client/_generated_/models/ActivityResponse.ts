/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthSessionExerciseResponse } from './StrengthSessionExerciseResponse';
export type ActivityResponse = {
    garminActivityId: string;
    activityType?: ActivityResponse.activityType;
    name?: string;
    movingTime?: number;
    avgHeartRate?: number;
    maxHeartRate?: number;
    avgPower?: number;
    avgSpeed?: number;
    distance?: number;
    secondsInHrZone?: Array<number>;
    secondsInPwrZone?: Array<number>;
    startTime: string;
    endTime?: string;
    exercises?: Array<StrengthSessionExerciseResponse>;
};
export namespace ActivityResponse {
    export enum activityType {
        RUNNING = 'RUNNING',
        CYCLING = 'CYCLING',
        STRENGTH_TRAINING = 'STRENGTH_TRAINING',
        WALKING = 'WALKING',
        HIKING = 'HIKING',
        XC_SKIING = 'XC_SKIING',
        SWIMMING = 'SWIMMING',
        OTHER = 'OTHER',
    }
}
