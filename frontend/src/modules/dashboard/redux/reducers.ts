import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { DASHBOARD_INITIAL_STATE } from './store/initial';
import {
    type ISearchFieldChange,
    type TSearchFields,
} from '../types';

export const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState: DASHBOARD_INITIAL_STATE,
    reducers: {
        replaceSearch: (state, { payload }: PayloadAction<TSearchFields>) => {
            Object.assign(state, payload);
        },

        setSearchField: (state, { payload }: PayloadAction<ISearchFieldChange>) => {
            state[payload.field] = payload.value;
        },

        setHasTicket: (state, { payload }: PayloadAction<boolean>) => {
            state.hasTicket = payload;
        },

        setTripFields: (state, { payload }: PayloadAction<TSearchFields | undefined>) => {
            state.trip = payload;
        },
    },
});
