import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type IGroupTransfer } from '../../../common/types/trips';
import { resetModuleState } from '../../../common/utils/resetModuleState';
import { EVENT_DEFAULT_STATE } from './store/initial';
import {
    type IContactFieldChange,
    type IEventError,
    type IEventResult,
    type IEventSource,
    type TPlanParams,
} from '../types';

export const {
    reducer: eventReducers,
    actions: {
        setEventSource,
        setPlanParams,
        setEventStatus,
        setEvent,
        setEventError,
        setContactField,
        setBookingStatus,
        setTransferStatus,
        setTransfer,
        setTransferCity,
        setTransferPeople,
        resetEvent,
    },
} = createSlice({
    name: 'event',
    initialState: EVENT_DEFAULT_STATE,
    reducers: {
        setEventSource: (state, { payload }: PayloadAction<IEventSource>) => {
            state.source = payload;
        },

        setPlanParams: (state, { payload }: PayloadAction<TPlanParams | undefined>) => {
            if (state.params?.origin !== payload?.origin || state.params?.people !== payload?.people) {
                delete state.transferCity;
                delete state.transferPeople;
                state.transferStatus = RuntimeStatuses.BeforeInitial;
            }

            state.params = payload;
            state.bookingStatus = RuntimeStatuses.BeforeInitial;
        },

        setEventStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
            delete state.error;
        },

        setEvent: (state, { payload }: PayloadAction<IEventResult>) => {
            state.data = payload;
            state.isExplicit = state.params?.nights !== undefined
                && state.params.service === payload.plan?.route?.options.service;
        },

        setEventError: (state, { payload }: PayloadAction<IEventError>) => {
            state.status = RuntimeStatuses.Error;
            state.error = payload;
        },

        setContactField: (state, { payload }: PayloadAction<IContactFieldChange>) => {
            state.contacts[payload.field] = payload.value;
        },

        setBookingStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.bookingStatus = payload;

            if (payload === RuntimeStatuses.Ready) state.contacts = EVENT_DEFAULT_STATE.contacts;
        },

        setTransferStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.transferStatus = payload;
        },

        setTransfer: (state, { payload }: PayloadAction<IGroupTransfer>) => {
            if (state.data) state.data.groupTransfer = payload;

            if (payload.myRequest) {
                state.transferCity = payload.myRequest.city;
                state.transferPeople = String(payload.myRequest.people);
            }
        },

        setTransferCity: (state, { payload }: PayloadAction<string>) => {
            state.transferCity = payload;
        },

        setTransferPeople: (state, { payload }: PayloadAction<string>) => {
            state.transferPeople = payload;
        },

        resetEvent: resetModuleState(EVENT_DEFAULT_STATE),
    },
});
