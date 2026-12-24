import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { type RuntimeStatuses } from '../../../common/enums/statuses';
import { type TNullable } from '../../../common/types/common';
import {
    type IFeaturedEvent,
    type TCategory,
} from '../../../common/types/events';
import { resetModuleState } from '../../../common/utils/resetModuleState';
import { MAIN_DEFAULT_STATE } from './store/initial';

export const {
    reducer: mainReducers,
    actions: {
        setCategory,
        setFeaturedEvents,
        setMainStatus,
        resetMain,
    },
} = createSlice({
    name: 'main',
    initialState: MAIN_DEFAULT_STATE,
    reducers: {
        setMainStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
        },

        setFeaturedEvents: (state, { payload }: PayloadAction<Array<IFeaturedEvent>>) => {
            state.featuredEvents = payload;
        },

        setCategory: (state, { payload }: PayloadAction<TNullable<TCategory>>) => {
            state.category = payload;
        },

        resetMain: resetModuleState(MAIN_DEFAULT_STATE),
    },
});
