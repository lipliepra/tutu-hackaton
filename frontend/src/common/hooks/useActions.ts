import { useMemo } from 'react';
import {
    type ResolveThunks,
    useDispatch,
} from 'react-redux';
import {
    type ActionCreatorsMapObject,
    bindActionCreators,
} from '@reduxjs/toolkit';

/** Связывает обычные и асинхронные экшены с dispatch. */
export const useActions = <T extends ActionCreatorsMapObject>(actions: T) => {
    const dispatch = useDispatch();

    return useMemo(() => bindActionCreators<T, ResolveThunks<T>>(actions, dispatch), [
        actions,
        dispatch,
    ]);
};
