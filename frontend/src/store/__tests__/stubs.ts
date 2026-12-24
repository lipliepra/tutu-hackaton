import {
    type Action,
    type Reducer,
} from '@reduxjs/toolkit';

export const STORE_UTILS_STATIC_KEY = 'static';

export const STORE_UTILS_DYNAMIC_KEY = 'dynamic';

export const STORE_UTILS_EMPTY_KEY = '';

const STORE_UTILS_INC_TYPE = 'test/inc';

export const STORE_UTILS_STATIC_INITIAL = 0;

export const STORE_UTILS_DYNAMIC_INITIAL = 10;

const createCounterReducer = (initial: number): Reducer<number, Action> =>
    (state = initial, action) => (action.type === STORE_UTILS_INC_TYPE
        ? state + 1
        : state);

const STORE_UTILS_STATIC_REDUCER = createCounterReducer(STORE_UTILS_STATIC_INITIAL);

export const STORE_UTILS_DYNAMIC_REDUCER = createCounterReducer(STORE_UTILS_DYNAMIC_INITIAL);

export const STORE_UTILS_STATIC_REDUCERS = { [STORE_UTILS_STATIC_KEY]: STORE_UTILS_STATIC_REDUCER };

export const STORE_UTILS_INC_ACTION: Action = { type: STORE_UTILS_INC_TYPE };
