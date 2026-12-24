import {
    combineReducers,
    configureStore,
    type Reducer,
} from '@reduxjs/toolkit';

/** Подключает редьюсер каждой страницы один раз, при первой загрузке её модуля. */
export const createStore = (staticReducers: Record<string, Reducer>) => {
    const reducers = { ...staticReducers };
    const store = configureStore<Record<string, unknown>>({
        reducer: reducers,
        devTools: import.meta.env.DEV,
    });

    const addModule = (key: string, reducer: Reducer) => {
        if (!key || key in reducers) return;

        reducers[key] = reducer;
        store.replaceReducer(combineReducers(reducers));
    };

    return Object.assign(store, { addModule });
};
