import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type TNullable } from '../../../common/types/common';
import {
    type IEventSearchItem,
    type TCategory,
} from '../../../common/types/events';
import { resetModuleState } from '../../../common/utils/resetModuleState';
import { type TSearchFields } from '../../../modules/dashboard/redux/dashboardSlice';
import { EVENTS_DEFAULT_STATE } from './store/initial';
import { type TTripFormat } from '../types';

export const {
    reducer: eventsReducers,
    actions: {
        startSearch,
        setEvents,
        setEventsStatus,
        setCategory,
        setFormat,
        resetEvents,
    },
} = createSlice({
    name: 'events',
    initialState: EVENTS_DEFAULT_STATE,
    reducers: {
        startSearch: (state, { payload }: PayloadAction<TSearchFields>) => {
            state.status = RuntimeStatuses.Loading;
            state.submittedSearch = payload;
            state.list = [];
        },

        setEvents: (state, { payload }: PayloadAction<Array<IEventSearchItem>>) => {
            state.list = payload;
        },

        setEventsStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
        },

        setCategory: (state, { payload }: PayloadAction<TNullable<TCategory>>) => {
            state.category = payload;
        },

        setFormat: (state, { payload }: PayloadAction<TTripFormat>) => {
            state.format = payload;
        },

        resetEvents: resetModuleState(EVENTS_DEFAULT_STATE),
    },
});
