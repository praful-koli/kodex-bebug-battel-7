/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CartService {
    /**
     * Get the current user's cart
     * @returns any Cart fetched successfully
     * @throws ApiError
     */
    public static getApiCart(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cart',
            errors: {
                401: `Authentication is required`,
            },
        });
    }
    /**
     * Add an item to the current user's cart
     * @param requestBody
     * @returns any Item added to cart successfully
     * @throws ApiError
     */
    public static postApiCart(
        requestBody: {
            productId: string;
            quantity: number;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cart',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication is required`,
                404: `Product not found`,
            },
        });
    }
}
