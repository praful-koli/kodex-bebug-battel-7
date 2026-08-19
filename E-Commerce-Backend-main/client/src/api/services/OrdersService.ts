/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrdersService {
    /**
     * Get the current user's order history
     * @returns any Order history fetched successfully
     * @throws ApiError
     */
    public static getApiOrders(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/orders',
            errors: {
                401: `Authentication is required`,
            },
        });
    }
    /**
     * Place an order from the current user's cart
     * @returns any Order placed successfully
     * @throws ApiError
     */
    public static postApiOrders(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/orders',
            errors: {
                400: `The cart is empty or contains unavailable products`,
                401: `Authentication is required`,
            },
        });
    }
}
