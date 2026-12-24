import {
    type Action,
    type Dispatch,
} from '@reduxjs/toolkit';

import { type TApiResponseError } from '../types/api';
import { type TFunc } from '../types/common';

/** Обработка ошибки запроса из Redux-экшена. */
interface IOnCatchParams {
    dispatch: Dispatch<Action>;
    /** Возвращает экшен ошибки или false для устаревшего ответа. */
    runError: TFunc<[TApiResponseError], Action | false>;
    /** Освобождает контроллер в том числе при отмене запроса. */
    runFinally: TFunc;
}

export const onCatch = ({
    dispatch,
    runError,
    runFinally,
}: IOnCatchParams) => (error: TApiResponseError) => {
    try {
        if (error.code === 'ERR_CANCELED') return;

        const action = runError(error);

        if (action === false) return;

        dispatch(action);

        if (error.response && error.code === 'ERR_BAD_RESPONSE') window.alert(error.code);
    } finally {
        runFinally();
    }
};
