import {
    type Action,
    type ThunkAction,
} from '@reduxjs/toolkit';
import { type AxiosError } from 'axios';

import { type IRootState } from './store';

/** Ответ API при успешном запросе. Страницы проверяют наличие результата перед записью в Redux. */
export interface IResponseData<T> {
    status: 'success';
    message: null;
    result?: T;
}

/** Ошибка запроса с сообщением сервера, если получен HTTP-ответ. */
export type TApiResponseError = AxiosError<{
    status: 'error' | 'not-found' | 'bad-request';
    message: string;
    result: null;
    errors: Array<{
        field: string;
        level: 'error';
        text: string;
    }>;
}>;

/** Redux-экшен с доступом к состоянию приложения или подключённой страницы. */
export type ThunkActionBaseCommon<S = IRootState> = ThunkAction<void, S, unknown, Action>;
