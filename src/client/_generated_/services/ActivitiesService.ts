/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { HistoricProgressResponse } from '../models/HistoricProgressResponse';
import type { WeeklySummaryResponse } from '../models/WeeklySummaryResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ActivitiesService {
    /**
     * @param weekStart
     * @returns WeeklySummaryResponse OK
     * @throws ApiError
     */
    public static getActivitiesSummary(
        weekStart: string,
    ): CancelablePromise<WeeklySummaryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/activities/weekly-summary/{weekStart}',
            path: {
                weekStart: weekStart,
            },
        });
    }
    /**
     * @returns HistoricProgressResponse OK
     * @throws ApiError
     */
    public static getHistoricProgress(): CancelablePromise<
        Array<HistoricProgressResponse>
    > {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/activities/historic-progress',
        });
    }
}
