import axios, { type AxiosRequestConfig } from 'axios';

import { type IResponseData } from '../../common/types/api';
import { API_CONTROLLER_CONFIG } from './constants';

const controller = axios.create(API_CONTROLLER_CONFIG);

export const API_CONTROLLER = {
    get: <T>(url: string, config?: AxiosRequestConfig) => controller.get<IResponseData<T>>(url, config),
    post: <T>(url: string, data: object, config?: AxiosRequestConfig) =>
        controller.post<IResponseData<T>>(url, data, config),
    put: <T>(url: string, data: object, config?: AxiosRequestConfig) =>
        controller.put<IResponseData<T>>(url, data, config),
    delete: <T>(url: string, config?: AxiosRequestConfig) => controller.delete<IResponseData<T>>(url, config),
};
