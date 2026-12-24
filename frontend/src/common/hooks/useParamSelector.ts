import {
    shallowEqual,
    useSelector,
} from 'react-redux';

/** Передаёт селектору дополнительные параметры и поверхностно сравнивает результаты. */
export const useParamsSelector = <TArgs extends Array<unknown>, TValue, TState>(
    selector: (state: TState, ...params: TArgs) => TValue,
    ...params: TArgs
): TValue => useSelector((state: TState) => selector(state, ...params), shallowEqual);
