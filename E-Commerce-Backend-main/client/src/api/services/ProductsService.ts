/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductsService {
    /**
     * List products
     * @param category Filter products by category.
     * @param search Search product names and descriptions.
     * @returns any Products fetched successfully
     * @throws ApiError
     */
    public static getApiProducts(
        category?: string,
        search?: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products',
            query: {
                'category': category,
                'search': search,
            },
        });
    }
    /**
     * Create a product
     * @param requestBody
     * @returns any Product created successfully
     * @throws ApiError
     */
    public static postApiProducts(
        requestBody: {
            name: string;
            description?: string;
            price: number;
            category: string;
            stock?: number;
            imageUrl?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication is required`,
                403: `Admin access is required`,
            },
        });
    }
    /**
     * Get a product by ID
     * @param id Product identifier.
     * @returns any Product fetched successfully
     * @throws ApiError
     */
    public static getApiProducts1(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Product not found`,
            },
        });
    }
    /**
     * Update a product
     * @param id Product identifier.
     * @param requestBody
     * @returns any Product updated successfully
     * @throws ApiError
     */
    public static putApiProducts(
        id: string,
        requestBody: {
            name?: string;
            description?: string;
            price?: number;
            category?: string;
            stock?: number;
            imageUrl?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication is required`,
                403: `Admin access is required`,
                404: `Product not found`,
            },
        });
    }
    /**
     * Delete a product
     * @param id Product identifier.
     * @returns any Product deleted successfully
     * @throws ApiError
     */
    public static deleteApiProducts(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Authentication is required`,
                403: `Admin access is required`,
                404: `Product not found`,
            },
        });
    }
}
