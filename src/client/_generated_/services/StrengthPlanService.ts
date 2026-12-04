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
   * @param externalId
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static getStrengthPlanByExternalId(
    externalId: string,
  ): CancelablePromise<StrengthPlanResponse> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/strength-plans/{externalId}",
      path: {
        externalId: externalId,
      },
    });
  }
  /**
   * @param externalId
   * @param requestBody
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static updateStrengthPlan(
    externalId: string,
    requestBody: StrengthPlanRequest,
  ): CancelablePromise<StrengthPlanResponse> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/api/strength-plans/{externalId}",
      path: {
        externalId: externalId,
      },
      body: requestBody,
      mediaType: "application/json",
    });
  }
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
   * @param externalId
   * @returns StrengthPlanResponse OK
   * @throws ApiError
   */
  public static deactivateStrengthPlan(
    externalId: string,
  ): CancelablePromise<StrengthPlanResponse> {
    return __request(OpenAPI, {
      method: "PATCH",
      url: "/api/strength-plans/{externalId}/deactivate",
      path: {
        externalId: externalId,
      },
    });
  }
}
