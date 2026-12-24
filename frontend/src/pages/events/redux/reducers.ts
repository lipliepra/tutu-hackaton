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
import { type TSearchFields } from '../../../modules/dashboard/types';
import { EVENTS_DEFAULT_STATE } from './store/initial';
import {
    type TSearchSuggestion,
    type TTripFormat,
} from '../types';

export const {
    reducer: eventsReducers,
    actions: {
        setSuggestion,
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
        setSuggestion: (state, { payload }: PayloadAction<TSearchSuggestion | undefined>) => {
            state.suggestion = payload;
        },
        startSearch: (state, { payload }: PayloadAction<TSearchFields>) => {
            state.status = RuntimeStatuses.Loading;
            state.submittedSearch = payload;
            state.list = [];
            delete state.lastSearch;
            delete state.suggestion;
        },

        setEvents: (state, { payload }: PayloadAction<Array<IEventSearchItem>>) => {
            const unique = new Map<string, IEventSearchItem>();

            for (const event of payload) {
                const current = unique.get(event.id);

                if (!current || event.totalPrice < current.totalPrice) unique.set(event.id, event);
            }

            state.list = Array.from(unique.values());
        },

        setEventsStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
        },

        setCategory: (state, { payload }: PayloadAction<TNullable<TCategory>>) => {
            state.category = payload;
            delete state.suggestion;
        },

        setFormat: (state, { payload }: PayloadAction<TTripFormat>) => {
            state.format = payload;
        },

        resetEvents: (state) => {
            const {
                submittedSearch,
                list,
                format,
                lastSearch,
            } = state;

            // На главной нет фильтра формата. Цена для конкретного формата там не подходит.
            if (state.status === RuntimeStatuses.Ready && submittedSearch && !format) {
                return {
                    ...EVENTS_DEFAULT_STATE,
                    lastSearch: {
                        fields: submittedSearch,
                        list,
                    },
                };
            }

            return {
                ...EVENTS_DEFAULT_STATE,
                lastSearch,
            };
        },
    },
});
