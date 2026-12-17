/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthSessionResponse } from "../models/StrengthSessionResponse";
import type { StrengthSessionSetResponse } from "../models/StrengthSessionSetResponse";
import type { StrengthSessionUpdateRequest } from "../models/StrengthSessionUpdateRequest";
import type { StrengthSetUpdateRequest } from "../models/StrengthSetUpdateRequest";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class StrengthSessionService {
  /**
   * @param sessionExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static getStrengthSession(
    sessionExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/strength-sessions/{sessionExternalId}",
      path: {
        sessionExternalId: sessionExternalId,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @param requestBody
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static updateNotes(
    sessionExternalId: string,
    requestBody: StrengthSessionUpdateRequest,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/api/strength-sessions/{sessionExternalId}",
      path: {
        sessionExternalId: sessionExternalId,
      },
      body: requestBody,
      mediaType: "application/json",
    });
  }
  /**
   * @param sessionExternalId
   * @returns any OK
   * @throws ApiError
   */
  public static deleteSession(
    sessionExternalId: string,
  ): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/api/strength-sessions/{sessionExternalId}",
      path: {
        sessionExternalId: sessionExternalId,
      },
    });
  }
  /**
   * @param strengthPlanExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static startStrengthSession(
    strengthPlanExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/strength-sessions/{strengthPlanExternalId}/start",
      path: {
        strengthPlanExternalId: strengthPlanExternalId,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @param exerciseExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static addExerciseToSession(
    sessionExternalId: string,
    exerciseExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/strength-sessions/{sessionExternalId}/exercises/{exerciseExternalId}",
      path: {
        sessionExternalId: sessionExternalId,
        exerciseExternalId: exerciseExternalId,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @param exerciseExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static removeExerciseFromSession(
    sessionExternalId: string,
    exerciseExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/api/strength-sessions/{sessionExternalId}/exercises/{exerciseExternalId}",
      path: {
        sessionExternalId: sessionExternalId,
        exerciseExternalId: exerciseExternalId,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @param exerciseExternalId
   * @returns StrengthSessionSetResponse OK
   * @throws ApiError
   */
  public static addSet(
    sessionExternalId: string,
    exerciseExternalId: string,
  ): CancelablePromise<StrengthSessionSetResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/strength-sessions/{sessionExternalId}/exercises/{exerciseExternalId}/sets",
      path: {
        sessionExternalId: sessionExternalId,
        exerciseExternalId: exerciseExternalId,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static finishStrengthSession(
    sessionExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "PATCH",
      url: "/api/strength-sessions/{sessionExternalId}/finish",
      path: {
        sessionExternalId: sessionExternalId,
      },
    });
  }
  /**
   * @param setExternalId
   * @returns any OK
   * @throws ApiError
   */
  public static removeSet(setExternalId: string): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/api/strength-sessions/sets/{setExternalId}",
      path: {
        setExternalId: setExternalId,
      },
    });
  }
  /**
   * @param setExternalId
   * @param requestBody
   * @returns StrengthSessionSetResponse OK
   * @throws ApiError
   */
  public static updateSet(
    setExternalId: string,
    requestBody: StrengthSetUpdateRequest,
  ): CancelablePromise<StrengthSessionSetResponse> {
    return __request(OpenAPI, {
      method: "PATCH",
      url: "/api/strength-sessions/sets/{setExternalId}",
      path: {
        setExternalId: setExternalId,
      },
      body: requestBody,
      mediaType: "application/json",
    });
  }
  /**
   * @param strengthPlanExternalId
   * @param limit
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static getRecentSessions(
    strengthPlanExternalId: string,
    limit: number = 5,
  ): CancelablePromise<Array<StrengthSessionResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/strength-sessions/{strengthPlanExternalId}/recent",
      path: {
        strengthPlanExternalId: strengthPlanExternalId,
      },
      query: {
        limit: limit,
      },
    });
  }
  /**
   * @param sessionExternalId
   * @returns StrengthSessionResponse OK
   * @throws ApiError
   */
  public static getStrengthSessionWithDetails(
    sessionExternalId: string,
  ): CancelablePromise<StrengthSessionResponse> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/strength-sessions/{sessionExternalId}/details",
      path: {
        sessionExternalId: sessionExternalId,
      },
    });
  }
}
