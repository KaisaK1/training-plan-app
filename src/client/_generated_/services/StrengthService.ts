/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StrengthPlanResponse } from '../models/StrengthPlanResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class StrengthService {
    /**
     * @returns StrengthPlanResponse OK
     * @throws ApiError
     */
    public static getStrengthPlans(): CancelablePromise<
        Array<StrengthPlanResponse>
    > {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/strength/plans',
        });
    }
}
