/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RaceCreateRequest = {
  name: string;
  date: string;
  type: RaceCreateRequest.type;
  priority: RaceCreateRequest.priority;
  distance: number;
  goalTime?: number;
  location?: string;
  notes?: string;
  adaptTrainingPlan: boolean;
};
export namespace RaceCreateRequest {
  export enum type {
    RUNNING = "RUNNING",
    CYCLING = "CYCLING",
    STRENGTH_TRAINING = "STRENGTH_TRAINING",
    WALKING = "WALKING",
    HIKING = "HIKING",
    XC_SKIING = "XC_SKIING",
    SWIMMING = "SWIMMING",
    OTHER = "OTHER",
  }
  export enum priority {
    A = "A",
    B = "B",
    C = "C",
  }
}
