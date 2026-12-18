/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WellnessResponse } from "../models/WellnessResponse";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class WellnessService {
  /**
   * @param startDate
   * @param endDate
   * @returns WellnessResponse OK
   * @throws ApiError
   */
  public static getWellnessData(
    startDate: string,
    endDate: string,
  ): CancelablePromise<Array<WellnessResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/wellness/start/{startDate}/end/{endDate}",
      path: {
        startDate: startDate,
        endDate: endDate,
      },
    });
  }
}
