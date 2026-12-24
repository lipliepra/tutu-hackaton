import {
    STORE_UTILS_DYNAMIC_INITIAL,
    STORE_UTILS_DYNAMIC_KEY,
    STORE_UTILS_DYNAMIC_REDUCER,
    STORE_UTILS_EMPTY_KEY,
    STORE_UTILS_INC_ACTION,
    STORE_UTILS_STATIC_INITIAL,
    STORE_UTILS_STATIC_KEY,
    STORE_UTILS_STATIC_REDUCERS,
} from './stubs';
import { createStore } from '../utils';

describe('Тесты на подключение редьюсеров страниц', () => {
    test('Создание стора с начальным состоянием статических редьюсеров', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);

        expect(store.getState()).toEqual({ [STORE_UTILS_STATIC_KEY]: STORE_UTILS_STATIC_INITIAL });
    });

    test('dispatch применяет экшен к статическому редьюсеру', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);

        store.dispatch(STORE_UTILS_INC_ACTION);

        expect(store.getState()).toEqual({ [STORE_UTILS_STATIC_KEY]: STORE_UTILS_STATIC_INITIAL + 1 });
    });

    test('addModule подключает динамический редьюсер в state', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);

        store.addModule(STORE_UTILS_DYNAMIC_KEY, STORE_UTILS_DYNAMIC_REDUCER);

        expect(store.getState()).toEqual({
            [STORE_UTILS_STATIC_KEY]: STORE_UTILS_STATIC_INITIAL,
            [STORE_UTILS_DYNAMIC_KEY]: STORE_UTILS_DYNAMIC_INITIAL,
        });
    });

    test('addModule с уже существующим ключом не меняет state', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);
        const stateBefore = store.getState();

        store.addModule(STORE_UTILS_STATIC_KEY, STORE_UTILS_DYNAMIC_REDUCER);

        expect(store.getState()).toBe(stateBefore);
    });

    test('addModule с пустым ключом не меняет state', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);
        const stateBefore = store.getState();

        store.addModule(STORE_UTILS_EMPTY_KEY, STORE_UTILS_DYNAMIC_REDUCER);

        expect(store.getState()).toBe(stateBefore);
    });

    test('Экшены применяются и к статическому, и к динамическому редьюсеру', () => {
        const store = createStore(STORE_UTILS_STATIC_REDUCERS);

        store.addModule(STORE_UTILS_DYNAMIC_KEY, STORE_UTILS_DYNAMIC_REDUCER);
        store.dispatch(STORE_UTILS_INC_ACTION);

        expect(store.getState()).toEqual({
            [STORE_UTILS_STATIC_KEY]: STORE_UTILS_STATIC_INITIAL + 1,
            [STORE_UTILS_DYNAMIC_KEY]: STORE_UTILS_DYNAMIC_INITIAL + 1,
        });
    });
});
