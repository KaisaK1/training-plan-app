/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthPlanRequest } from "../models/StrengthPlanRequest";
import type { StrengthPlanResponse } from "../models/StrengthPlanResponse";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class StrengthPlanService {
  /**
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static getStrengthPlans(): CancelablePromise<
    Array<StrengthPlanResponse>
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/strength-plans",
    });
  }
  /**
   * @param requestBody
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static createStrengthPlan(
    requestBody: StrengthPlanRequest,
  ): CancelablePromise<StrengthPlanResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/strength-plans",
      body: requestBody,
      mediaType: "application/json",
    });
  }
  /**
   * @param planExternalId
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static deactivateStrengthPlan(
    planExternalId: string,
  ): CancelablePromise<StrengthPlanResponse> {
    return __request(OpenAPI, {
      method: "PATCH",
      url: "/api/strength-plans/{planExternalId}/deactivate",
      path: {
        planExternalId: planExternalId,
      },
    });
  }
}
