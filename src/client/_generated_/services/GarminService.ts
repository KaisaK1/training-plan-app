/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GarminService {
    /**
     * @param from
     * @returns any OK
     * @throws ApiError
     */
    public static syncGarminData(from?: string): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/garmin/sync',
            query: {
                from: from,
            },
        });
    }
}
