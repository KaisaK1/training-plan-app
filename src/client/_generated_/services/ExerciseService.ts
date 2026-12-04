/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExerciseRequest } from "../models/ExerciseRequest";
import type { ExerciseResponse } from "../models/ExerciseResponse";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class ExerciseService {
  /**
   * @returns ExerciseResponse OK
   * @throws ApiError
   */
  public static getExercises(): CancelablePromise<Array<ExerciseResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/exercises",
    });
  }
  /**
   * @param requestBody
   * @returns ExerciseResponse OK
   * @throws ApiError
   */
  public static createExercise(
    requestBody: ExerciseRequest,
  ): CancelablePromise<ExerciseResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/exercises",
      body: requestBody,
      mediaType: "application/json",
    });
  }
}
