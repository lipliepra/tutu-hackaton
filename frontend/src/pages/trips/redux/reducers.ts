import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { type RuntimeStatuses } from '../../../common/enums/statuses';
import { resetModuleState } from '../../../common/utils/resetModuleState';
import { TRIPS_DEFAULT_STATE } from './store/initial';
import { type IGetTripsResult } from '../types';

export const {
    reducer: tripsReducers,
    actions: {
        setTripsStatus,
        setTrips,
        resetTrips,
    },
} = createSlice({
    name: 'trips',
    initialState: TRIPS_DEFAULT_STATE,
    reducers: {
        setTripsStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
        },

        setTrips: (state, { payload }: PayloadAction<IGetTripsResult>) => {
            state.list = payload.list;
            state.transferRequests = payload.transferRequests;
        },

        resetTrips: resetModuleState(TRIPS_DEFAULT_STATE),
    },
});
