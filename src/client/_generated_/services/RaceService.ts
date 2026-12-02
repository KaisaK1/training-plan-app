/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RaceCreateRequest } from "../models/RaceCreateRequest";
import type { RaceResponse } from "../models/RaceResponse";
import type { RaceUpdateRequest } from "../models/RaceUpdateRequest";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class RaceService {
  /**
   * @param externalId
   * @param requestBody
   * @returns RaceResponse OK
   * @throws ApiError
   */
  public static updateRace(
    externalId: string,
    requestBody: RaceUpdateRequest,
  ): CancelablePromise<RaceResponse> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/api/races/{externalId}",
      path: {
        externalId: externalId,
      },
      body: requestBody,
      mediaType: "application/json",
    });
  }
  /**
   * @param externalId
   * @returns any OK
   * @throws ApiError
   */
  public static deleteRace(externalId: string): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/api/races/{externalId}",
      path: {
        externalId: externalId,
      },
    });
  }
  /**
   * @returns RaceResponse OK
   * @throws ApiError
   */
  public static getRaces(): CancelablePromise<Array<RaceResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/races",
    });
  }
  /**
   * @param requestBody
   * @returns RaceResponse OK
   * @throws ApiError
   */
  public static createRace(
    requestBody: RaceCreateRequest,
  ): CancelablePromise<RaceResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/races",
      body: requestBody,
      mediaType: "application/json",
    });
  }
}
